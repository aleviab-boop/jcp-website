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

const rawLines = csv.split(/\r?\n/);
const rows = rawLines.map(parseCsvLine);

console.log('=== ALL ROWS WITH INDICES ===');
rows.forEach((r, i) => {
  console.log(`Row ${i}: ${JSON.stringify(r)}`);
});
