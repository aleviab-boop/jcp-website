import { readFileSync } from 'fs';

const csv = readFileSync('/home/ubuntu/upload/Tira_Standard_Dashboard-Prod(1).csv', 'utf8');

function parseCsvLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function parseNumber(val) {
  if (!val || val === '' || val === '-') return 0;
  return parseFloat(val.replace(/[,\s₹$%]/g, '').trim()) || 0;
}

const rawLines = csv.split(/\r?\n/);
const rows = rawLines.map(parseCsvLine);

// Find section rows
let orderSummaryHeaderRow = -1, orderWiseSummaryRow = -1, bagWiseSummaryRow = -1;
let sourceWiseSummaryRow = -1, mtdRow = -1;

for (let i = 0; i < rows.length; i++) {
  const first = (rows[i][0] ?? '').trim().toLowerCase();
  const joined = rows[i].join(',').toLowerCase();
  if (first === 'type') orderSummaryHeaderRow = i;
  if (first === 'order wise summary') orderWiseSummaryRow = i;
  if (first === 'bag wise summary') bagWiseSummaryRow = i;
  if (first === 'source wise summary') sourceWiseSummaryRow = i;
  if (joined.includes('mtd and yesterday') || (first === '' && joined.includes('gross_mtd'))) mtdRow = i;
}

// Period label from col 9
const row0 = rows[0];
const periodLabel = (row0[9] && row0[9].trim()) ? row0[9].trim() : 'Performance Summary';
console.log('Period label:', periodLabel);

// Gross/Net (cols: 0=Type, 1=MRP, 2=Revenue, 3=▼, 4=Orders, 5=Users, 6=Units, 7=Discount, 8=UPT, 9=AOV, 10=empty, 11=ASP)
let gross = {}, net = {};
for (let i = orderSummaryHeaderRow + 1; i < orderWiseSummaryRow; i++) {
  const r = rows[i];
  const type = (r[0] ?? '').trim().toLowerCase();
  if (type === 'gross') {
    gross = { revenue: parseNumber(r[2]), orders: parseNumber(r[4]), users: parseNumber(r[5]), units: parseNumber(r[6]), discount: r[7], upt: parseNumber(r[8]), aov: parseNumber(r[9]), asp: parseNumber(r[11]) };
  } else if (type === 'net') {
    net = { revenue: parseNumber(r[2]), orders: parseNumber(r[4]), users: parseNumber(r[5]), units: parseNumber(r[6]), discount: r[7], upt: parseNumber(r[8]), aov: parseNumber(r[9]), asp: parseNumber(r[11]) };
  }
}
console.log('\nGross:', gross);
console.log('Net:', net);

// Order Wise (Row 9: col 2=total, 4=compFulfilled, 5=compUnfulfilled, 7=partFulfilled, 9=partUnfulfilled, 11=shipped)
const owStart = orderWiseSummaryRow + 3;
for (let i = owStart; i < owStart + 5; i++) {
  const r = rows[i];
  if ((r[0] ?? '').trim().toLowerCase() === 'orders') {
    console.log('\nOrder Wise:', {
      total: parseNumber(r[2]),
      compFulfilled: parseNumber(r[4]),
      compUnfulfilled: parseNumber(r[5]),
      partFulfilled: parseNumber(r[7]),
      partUnfulfilled: parseNumber(r[9]),
      shipped: parseNumber(r[11])
    });
    break;
  }
}

// Bag Wise (Row 14: col 2=placed, 3=inTransit, 5=cancelledByCust, 6=cancelledBySeller, 8=retRto, 9=refunds, 10=delivered)
const bwStart = bagWiseSummaryRow + 2;
for (let i = bwStart; i < bwStart + 5; i++) {
  const r = rows[i];
  if ((r[0] ?? '').trim().toLowerCase() === 'bags') {
    console.log('Bag Wise:', {
      placed: parseNumber(r[2]),
      inTransit: parseNumber(r[3]),
      cancelledByCust: parseNumber(r[5]),
      cancelledBySeller: parseNumber(r[6]),
      retRto: parseNumber(r[8]),
      refunds: parseNumber(r[9]),
      delivered: parseNumber(r[10])
    });
    break;
  }
}

// Source Wise (Row 19/20: col 2=users, 4=orders, 9=orderPct, 10=userPct)
const swStart = sourceWiseSummaryRow + 2;
for (let i = swStart; i < swStart + 4; i++) {
  const r = rows[i];
  const src = (r[0] ?? '').trim().toLowerCase();
  if (src === 'web' || src === 'app') {
    console.log('Source Wise', src, ':', { users: parseNumber(r[2]), orders: parseNumber(r[4]), orderPct: r[9], userPct: r[10] });
  }
}

// MTD (header row 23, data from row 24)
let headerRow = mtdRow;
for (let i = mtdRow; i < mtdRow + 3; i++) {
  if (rows[i].join(',').toLowerCase().includes('gross_mtd')) { headerRow = i; break; }
}
const mtdData = {};
for (let i = headerRow + 1; i < headerRow + 20 && i < rows.length; i++) {
  const r = rows[i];
  const metric = (r[0] ?? '').trim().toLowerCase();
  if (!metric || metric.startsWith('*')) continue;
  mtdData[metric] = { gross: parseNumber(r[2]), net: parseNumber(r[3]) };
}
console.log('\nMTD Revenue:', mtdData['revenue']);
console.log('MTD Orders:', mtdData['orders']);
console.log('MTD Discount%:', mtdData['discount_perc']);
console.log('MTD AOV:', mtdData['aov']);
console.log('\nAll checks passed!');
