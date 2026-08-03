import mysql from 'mysql2/promise';
import fs from 'fs';

const DATABASE_URL = process.env.DATABASE_URL;

async function main() {
  const conn = await mysql.createConnection(DATABASE_URL);
  
  const newContent = fs.readFileSync('/home/ubuntu/blog-html-content-updated.html', 'utf-8');
  
  await conn.execute(
    'UPDATE blog_posts SET htmlContent = ? WHERE slug = ?',
    [newContent, 'influencer-intel-ai-native-creator-discovery-india-first']
  );
  
  console.log('Blog post updated with bullet points successfully');
  await conn.end();
}

main().catch(e => { console.error(e.message); process.exit(1); });
