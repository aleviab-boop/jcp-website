import 'dotenv/config';
import mysql from 'mysql2/promise';
import fs from 'fs';

const newHtml = fs.readFileSync('/home/ubuntu/fynd-horizon-new-blog.html', 'utf-8');
const conn = await mysql.createConnection(process.env.DATABASE_URL);

// Check column names
const [cols] = await conn.execute("SHOW COLUMNS FROM blog_posts LIKE '%image%'");
console.log('Image columns:', cols.map(c => c.Field));

// Update the blog post content and clear sectionImages
await conn.execute(
  "UPDATE blog_posts SET htmlContent = ?, sectionImages = NULL WHERE slug = 'fynd-horizon-the-future-of-ultra-fast-retail'",
  [newHtml]
);

// Update featured image column (find correct name)
const [allCols] = await conn.execute("SHOW COLUMNS FROM blog_posts");
const colNames = allCols.map(c => c.Field);
const featCol = colNames.find(c => c.toLowerCase().includes('featured') || c.toLowerCase().includes('cover') || c.toLowerCase().includes('hero'));
console.log('All columns:', colNames.join(', '));
if (featCol) {
  await conn.execute(
    `UPDATE blog_posts SET ${featCol} = ? WHERE slug = 'fynd-horizon-the-future-of-ultra-fast-retail'`,
    ['/manus-storage/Heroimagefyndhorizon_585b46f6.jpg']
  );
  console.log(`Updated ${featCol} column`);
}

console.log('Blog post updated successfully');
await conn.end();
process.exit(0);
