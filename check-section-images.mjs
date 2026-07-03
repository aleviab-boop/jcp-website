import 'dotenv/config';
import mysql from 'mysql2/promise';

const conn = await mysql.createConnection(process.env.DATABASE_URL);
const [rows] = await conn.execute(
  "SELECT sectionImages FROM blog_posts WHERE slug = 'fynd-horizon-the-future-of-ultra-fast-retail'"
);
console.log('sectionImages value:', JSON.stringify(rows[0].sectionImages));
console.log('Type:', typeof rows[0].sectionImages);
await conn.end();
process.exit(0);
