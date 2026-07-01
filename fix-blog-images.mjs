import mysql from 'mysql2/promise';

const conn = await mysql.createConnection(process.env.DATABASE_URL);

// Get current htmlContent
const [rows] = await conn.execute(
  "SELECT htmlContent FROM blog_posts WHERE slug = 'styleos-your-wardrobe-reimagined-by-ai'"
);

let html = rows[0].htmlContent;

// Remove the Virtual Try-On figure block
const tryonRegex = /<figure[^>]*>[\s\S]*?blog-stylist-tryon[\s\S]*?<\/figure>/;
html = html.replace(tryonRegex, '');

// Center the closet-wardrobe and closet-filter images by ensuring their figure has text-align: center and the img has margin: 0 auto; display: block
html = html.replace(
  /(<img src="\/manus-storage\/blog-closet-wardrobe[^"]*"[^>]*style=")([^"]*)(")[^>]*(\/?>)/,
  '$1max-width: 360px; border-radius: 16px; box-shadow: 0 8px 32px rgba(0,0,0,0.3); display: block; margin: 0 auto;$3 $4'
);

html = html.replace(
  /(<img src="\/manus-storage\/blog-closet-filter[^"]*"[^>]*style=")([^"]*)(")[^>]*(\/?>)/,
  '$1max-width: 360px; border-radius: 16px; box-shadow: 0 8px 32px rgba(0,0,0,0.3); display: block; margin: 0 auto;$3 $4'
);

// Also center the AI stylist image
html = html.replace(
  /(<img src="\/manus-storage\/blog-ai-stylist[^"]*"[^>]*style=")([^"]*)(")[^>]*(\/?>)/,
  '$1max-width: 360px; border-radius: 16px; box-shadow: 0 8px 32px rgba(0,0,0,0.3); display: block; margin: 0 auto;$3 $4'
);

// Update the database
await conn.execute(
  "UPDATE blog_posts SET htmlContent = ? WHERE slug = 'styleos-your-wardrobe-reimagined-by-ai'",
  [html]
);

console.log('Blog post updated successfully');
console.log('Try-on image removed:', !html.includes('blog-stylist-tryon'));
console.log('Closet wardrobe image present:', html.includes('blog-closet-wardrobe'));
console.log('Closet filter image present:', html.includes('blog-closet-filter'));
console.log('AI stylist image present:', html.includes('blog-ai-stylist'));

await conn.end();
