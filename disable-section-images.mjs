import 'dotenv/config';
import mysql from 'mysql2/promise';

const conn = await mysql.createConnection(process.env.DATABASE_URL);
// Set sectionImages to an empty JSON object so the frontend won't try to regenerate them
await conn.execute(
  "UPDATE blog_posts SET sectionImages = '{}' WHERE slug = 'fynd-horizon-the-future-of-ultra-fast-retail'"
);
console.log('Set sectionImages to empty object to prevent regeneration');
await conn.end();
process.exit(0);
