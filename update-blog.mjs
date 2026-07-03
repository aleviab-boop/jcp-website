import 'dotenv/config';
import mysql from 'mysql2/promise';
import fs from 'fs';

const newHtml = fs.readFileSync('/home/ubuntu/fynd-horizon-new-blog.html', 'utf-8');
const conn = await mysql.createConnection(process.env.DATABASE_URL);

await conn.execute(
  "UPDATE blog_posts SET htmlContent = ? WHERE slug = 'fynd-horizon-the-future-of-ultra-fast-retail'",
  [newHtml]
);

console.log('Blog post updated with YouTube embed');
await conn.end();
process.exit(0);
