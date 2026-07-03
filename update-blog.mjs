import 'dotenv/config';
import mysql from 'mysql2/promise';
import fs from 'fs';

const newHtml = fs.readFileSync('/home/ubuntu/fynd-horizon-new-blog.html', 'utf-8');
const conn = await mysql.createConnection(process.env.DATABASE_URL);

// Update the blog post content and also clear sectionImages so they regenerate
await conn.execute(
  "UPDATE blog_posts SET htmlContent = ?, sectionImages = NULL WHERE slug = 'fynd-horizon-the-future-of-ultra-fast-retail'",
  [newHtml]
);

// Update the excerpt/description to match the new tone
const newExcerpt = "You know that feeling when you walk into a clothing store, spot something gorgeous, and then spend twenty minutes hunting for your size? What if none of that had to happen anymore? Fynd Horizon is a completely new way to shop — already live in select Reliance Trends stores.";
await conn.execute(
  "UPDATE blog_posts SET excerpt = ? WHERE slug = 'fynd-horizon-the-future-of-ultra-fast-retail'",
  [newExcerpt]
);

console.log('Blog post updated successfully');
console.log('New HTML length:', newHtml.length);
await conn.end();
process.exit(0);
