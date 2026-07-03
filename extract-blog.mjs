import 'dotenv/config';
import mysql from 'mysql2/promise';
import fs from 'fs';

const conn = await mysql.createConnection(process.env.DATABASE_URL);
const [rows] = await conn.execute(
  "SELECT htmlContent FROM blog_posts WHERE slug = 'fynd-horizon-the-future-of-ultra-fast-retail'"
);
if (rows.length > 0) {
  fs.writeFileSync('/home/ubuntu/fynd-horizon-current-html.html', rows[0].htmlContent);
  console.log('Saved to /home/ubuntu/fynd-horizon-current-html.html');
  console.log('Length:', rows[0].htmlContent.length);
}
await conn.end();
process.exit(0);
