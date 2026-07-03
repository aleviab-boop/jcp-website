import 'dotenv/config';
import mysql from 'mysql2/promise';

const conn = await mysql.createConnection(process.env.DATABASE_URL);
const [rows] = await conn.execute(
  "SELECT id, slug, status, title, LEFT(htmlContent, 100) as htmlSnippet FROM blog_posts WHERE slug = 'fynd-horizon-the-future-of-ultra-fast-retail'"
);
console.log('Found rows:', rows.length);
if (rows.length > 0) {
  console.log(JSON.stringify(rows[0], null, 2));
}
await conn.end();
