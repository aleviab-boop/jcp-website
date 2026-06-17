import { drizzle } from "drizzle-orm/mysql2";
import { desc, lt, gt, sql } from "drizzle-orm";

const db = drizzle(process.env.DATABASE_URL);

async function main() {
  // Get 2 entries before April 29 (old format)
  const oldEntries = await db.execute(sql`
    SELECT title, displayTitle, displaySummary, publishedAt 
    FROM update_log_entries 
    WHERE publishedAt < '2026-04-30' 
    ORDER BY publishedAt DESC 
    LIMIT 2
  `);
  
  // Get 2 entries after April 29 (new format)
  const newEntries = await db.execute(sql`
    SELECT title, displayTitle, displaySummary, publishedAt 
    FROM update_log_entries 
    WHERE publishedAt > '2026-04-30' 
    ORDER BY publishedAt DESC 
    LIMIT 2
  `);

  console.log('=== OLD FORMAT (before Apr 29) ===');
  for (const e of oldEntries[0]) {
    console.log('Title:', e.title);
    console.log('DisplayTitle:', e.displayTitle);
    console.log('Date:', e.publishedAt);
    console.log('DisplaySummary:', String(e.displaySummary).substring(0, 400));
    console.log('---');
  }
  
  console.log('\n=== NEW FORMAT (after Apr 29) ===');
  for (const e of newEntries[0]) {
    console.log('Title:', e.title);
    console.log('DisplayTitle:', e.displayTitle);
    console.log('Date:', e.publishedAt);
    console.log('DisplaySummary:', String(e.displaySummary).substring(0, 400));
    console.log('---');
  }
}
main().then(() => process.exit(0)).catch(e => { console.error(e); process.exit(1); });
