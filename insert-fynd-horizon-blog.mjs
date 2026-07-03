import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

const htmlContent = `
<article class="fynd-horizon-blog">

<p style="font-size: 1.2rem; line-height: 1.8; color: #e0e0e0; margin-bottom: 2rem;">
Imagine walking into your neighbourhood Reliance Trends store and having access to <strong>50,000+ styles</strong> — not on cramped racks, but on a life-size LED wall that shows every garment on <em>your</em> body. No waiting rooms. No wrong sizes. No disappointment. That's <strong>Fynd Horizon</strong>.
</p>

<figure style="margin: 2.5rem auto; text-align: center; max-width: 100%;">
  <img src="/manus-storage/fynd-horizon-installation_8fc5d0e7.jpg" alt="Fynd Horizon LED wall installation at a Reliance Trends store" style="width: 100%; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.3);" />
  <figcaption style="margin-top: 0.75rem; font-size: 0.9rem; color: #999;">Fynd Horizon LED wall installation at a Reliance Trends store — bringing infinite inventory to life.</figcaption>
</figure>

<h2 style="color: #fff; margin-top: 3rem; margin-bottom: 1rem;">The Numbers That Matter</h2>

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin: 2rem 0;">
  <div style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 1.5rem; text-align: center;">
    <div style="font-size: 2rem; font-weight: 700; color: #4ade80;">50,000+</div>
    <div style="font-size: 0.9rem; color: #aaa; margin-top: 0.5rem;">Styles available per store</div>
  </div>
  <div style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 1.5rem; text-align: center;">
    <div style="font-size: 2rem; font-weight: 700; color: #4ade80;">98.3%</div>
    <div style="font-size: 0.9rem; color: #aaa; margin-top: 0.5rem;">Body measurement accuracy</div>
  </div>
  <div style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 1.5rem; text-align: center;">
    <div style="font-size: 2rem; font-weight: 700; color: #4ade80;">30 min</div>
    <div style="font-size: 0.9rem; color: #aaa; margin-top: 0.5rem;">Standard delivery time</div>
  </div>
  <div style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 1.5rem; text-align: center;">
    <div style="font-size: 2rem; font-weight: 700; color: #4ade80;">24-48 hr</div>
    <div style="font-size: 0.9rem; color: #aaa; margin-top: 0.5rem;">Made-to-order delivery</div>
  </div>
</div>

<h2 style="color: #fff; margin-top: 3rem; margin-bottom: 1rem;">See It in Action</h2>

<p style="color: #ccc; margin-bottom: 1.5rem;">Watch how Fynd Horizon transforms the in-store shopping experience — from body scan to virtual try-on to checkout.</p>

<figure style="margin: 2rem auto; text-align: center; max-width: 100%;">
  <video controls playsinline preload="metadata" poster="/manus-storage/fynd-horizon-video-thumb_6768abca.jpg" style="width: 100%; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.3);">
    <source src="/manus-storage/fynd-horizon-video_3da1af5b.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>
  <figcaption style="margin-top: 0.75rem; font-size: 0.9rem; color: #999;">Fynd Horizon walkthrough — the complete in-store experience.</figcaption>
</figure>

<h2 style="color: #fff; margin-top: 3rem; margin-bottom: 1rem;">How It Works: Your Journey in 6 Simple Steps</h2>

<p style="color: #ccc; margin-bottom: 2rem;">The entire experience takes just minutes. Here's what happens when you walk into a Horizon-enabled store:</p>

<div style="margin: 2rem 0;">

<div style="background: rgba(255,255,255,0.03); border-left: 3px solid #4ade80; padding: 1.5rem; margin-bottom: 1.5rem; border-radius: 0 8px 8px 0;">
  <h3 style="color: #4ade80; margin: 0 0 0.5rem 0; font-size: 1.1rem;">Step 1 — Body Scan (One-Time Setup)</h3>
  <p style="color: #ccc; margin: 0;">Take three quick photos — a selfie, a front full-body shot, and a side shot. That's it. The system creates your precise body profile capturing your measurements with 98.3% accuracy. You only do this once; your profile stays saved for every future visit.</p>
</div>

<div style="background: rgba(255,255,255,0.03); border-left: 3px solid #4ade80; padding: 1.5rem; margin-bottom: 1.5rem; border-radius: 0 8px 8px 0;">
  <h3 style="color: #4ade80; margin: 0 0 0.5rem 0; font-size: 1.1rem;">Step 2 — Browse 50,000+ Styles</h3>
  <p style="color: #ccc; margin: 0;">Swipe through the entire inventory on a life-size LED wall. Filter by occasion, colour, trend, or price. Every garment from the unified catalog is available — not just what fits on the store's racks.</p>
</div>

<div style="background: rgba(255,255,255,0.03); border-left: 3px solid #4ade80; padding: 1.5rem; margin-bottom: 1.5rem; border-radius: 0 8px 8px 0;">
  <h3 style="color: #4ade80; margin: 0 0 0.5rem 0; font-size: 1.1rem;">Step 3 — Virtual Try-On</h3>
  <p style="color: #ccc; margin: 0;">See any garment on <em>your</em> body — not a generic model. The LED wall shows you a life-size, photorealistic rendering of how the outfit looks on you, from multiple angles. Try on as many outfits as you want in seconds.</p>
</div>

<div style="background: rgba(255,255,255,0.03); border-left: 3px solid #4ade80; padding: 1.5rem; margin-bottom: 1.5rem; border-radius: 0 8px 8px 0;">
  <h3 style="color: #4ade80; margin: 0 0 0.5rem 0; font-size: 1.1rem;">Step 4 — Buy with One Tap</h3>
  <p style="color: #ccc; margin: 0;">Found something you love? One tap to checkout. Your order is confirmed instantly and manufacturing begins immediately — no warehouse pulls, no waiting for stock.</p>
</div>

<div style="background: rgba(255,255,255,0.03); border-left: 3px solid #4ade80; padding: 1.5rem; margin-bottom: 1.5rem; border-radius: 0 8px 8px 0;">
  <h3 style="color: #4ade80; margin: 0 0 0.5rem 0; font-size: 1.1rem;">Step 5 — Made Just for You</h3>
  <p style="color: #ccc; margin: 0;">Your garment is cut, sewn, and quality-checked at a partner factory — made to your exact measurements. No mass production. No inventory sitting in warehouses. Just your garment, made fresh.</p>
</div>

<div style="background: rgba(255,255,255,0.03); border-left: 3px solid #4ade80; padding: 1.5rem; margin-bottom: 1.5rem; border-radius: 0 8px 8px 0;">
  <h3 style="color: #4ade80; margin: 0 0 0.5rem 0; font-size: 1.1rem;">Step 6 — Delivered to Your Doorstep</h3>
  <p style="color: #ccc; margin: 0;">Standard items arrive in <strong>30 minutes</strong> via dark-store fulfilment. Made-to-order pieces reach you in <strong>24-48 hours</strong>. Either way, it fits perfectly because it was made for your body.</p>
</div>

</div>

<figure style="margin: 2.5rem auto; text-align: center; max-width: 100%;">
  <img src="/manus-storage/fynd-horizon-infinite-aisle_8b6a49b8.jpg" alt="Infinite Aisle catalog grid showing garments available to browse in-store" style="width: 100%; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.3);" />
  <figcaption style="margin-top: 0.75rem; font-size: 0.9rem; color: #999;">The Infinite Aisle — customers browse thousands of styles on a life-size LED display.</figcaption>
</figure>

<h2 style="color: #fff; margin-top: 3rem; margin-bottom: 1rem;">The In-Store Experience</h2>

<p style="color: #ccc; margin-bottom: 1.5rem;">
Walking into a Horizon-enabled store feels different. A large LED wall dominates one section of the store, displaying a curated grid of garments. An iPad kiosk lets you interact — browse, filter, select. Cameras capture your body profile in seconds. The entire setup blends seamlessly into the existing Trends store layout.
</p>

<p style="color: #ccc; margin-bottom: 1.5rem;">
There are no fitting rooms involved. No piles of clothes to try. You stand in front of the LED wall and see yourself wearing any garment you choose — in real time, at life size, from multiple angles. It's like having an infinite fitting room without the hassle.
</p>

<figure style="margin: 2.5rem auto; text-align: center; max-width: 100%;">
  <img src="/manus-storage/fynd-horizon-hardware-kit_6dbf89b4.jpg" alt="In-store hardware setup with LED wall and iPad kiosk" style="width: 100%; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.3);" />
  <figcaption style="margin-top: 0.75rem; font-size: 0.9rem; color: #999;">The in-store setup — LED wall, iPad kiosk, and depth cameras working together seamlessly.</figcaption>
</figure>

<h2 style="color: #fff; margin-top: 3rem; margin-bottom: 1rem;">Two Ways to Get the Perfect Fit</h2>

<p style="color: #ccc; margin-bottom: 1.5rem;">Fynd Horizon offers two distinct paths depending on what you need:</p>

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin: 2rem 0;">
  <div style="background: rgba(74, 222, 128, 0.05); border: 1px solid rgba(74, 222, 128, 0.2); border-radius: 12px; padding: 2rem;">
    <h3 style="color: #4ade80; margin: 0 0 1rem 0;">Standard Fit</h3>
    <p style="color: #ccc; margin: 0 0 0.75rem 0;">Choose from existing sizes (S, M, L, XL, etc.) that are pre-stocked in dark stores near you.</p>
    <p style="color: #aaa; margin: 0; font-size: 0.9rem;"><strong>Delivery:</strong> 30 minutes via hyperlocal fulfilment</p>
  </div>
  <div style="background: rgba(74, 222, 128, 0.05); border: 1px solid rgba(74, 222, 128, 0.2); border-radius: 12px; padding: 2rem;">
    <h3 style="color: #4ade80; margin: 0 0 1rem 0;">Measure-Perfect Fit (Made-to-Order)</h3>
    <p style="color: #ccc; margin: 0 0 0.75rem 0;">Get a garment made to your exact body measurements. Cut, sewn, and quality-checked at a partner factory.</p>
    <p style="color: #aaa; margin: 0; font-size: 0.9rem;"><strong>Delivery:</strong> 24-48 hours from order to doorstep</p>
  </div>
</div>

<h2 style="color: #fff; margin-top: 3rem; margin-bottom: 1rem;">Why This Changes Everything</h2>

<p style="color: #ccc; margin-bottom: 1.5rem;">
Traditional retail is constrained by floor space. A typical Trends store displays around 2,000 items — limited by how many racks fit in the store. When your size or preferred colour isn't available, you walk out empty-handed. Horizon removes that constraint entirely.
</p>

<div style="overflow-x: auto; margin: 2rem 0;">
<table style="width: 100%; border-collapse: collapse; font-size: 0.95rem;">
  <thead>
    <tr style="border-bottom: 2px solid rgba(255,255,255,0.1);">
      <th style="padding: 1rem; text-align: left; color: #fff;"></th>
      <th style="padding: 1rem; text-align: left; color: #999;">Traditional Store</th>
      <th style="padding: 1rem; text-align: left; color: #4ade80;">With Fynd Horizon</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
      <td style="padding: 1rem; color: #ccc; font-weight: 600;">Styles per store</td>
      <td style="padding: 1rem; color: #999;">~2,000</td>
      <td style="padding: 1rem; color: #ccc;">50,000+</td>
    </tr>
    <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
      <td style="padding: 1rem; color: #ccc; font-weight: 600;">Inventory risk</td>
      <td style="padding: 1rem; color: #999;">High — unsold stock sits for ~45 days</td>
      <td style="padding: 1rem; color: #ccc;">Zero — only make what's sold</td>
    </tr>
    <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
      <td style="padding: 1rem; color: #ccc; font-weight: 600;">Returns rate</td>
      <td style="padding: 1rem; color: #999;">~8.5% (sizing issues)</td>
      <td style="padding: 1rem; color: #ccc;">&lt;2% (precise fit)</td>
    </tr>
    <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
      <td style="padding: 1rem; color: #ccc; font-weight: 600;">Delivery speed</td>
      <td style="padding: 1rem; color: #999;">48 hrs standard, 7 days custom</td>
      <td style="padding: 1rem; color: #ccc;">30 min standard, 24-48 hr custom</td>
    </tr>
    <tr>
      <td style="padding: 1rem; color: #ccc; font-weight: 600;">Revenue potential</td>
      <td style="padding: 1rem; color: #999;">Limited by floor space</td>
      <td style="padding: 1rem; color: #ccc;">25× from the same footprint</td>
    </tr>
  </tbody>
</table>
</div>

<figure style="margin: 2.5rem auto; text-align: center; max-width: 100%;">
  <img src="/manus-storage/fynd-horizon-admin-dashboard_1ddb62e3.jpg" alt="Infinite Studio admin dashboard showing weekly performance metrics" style="width: 100%; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.3);" />
  <figcaption style="margin-top: 0.75rem; font-size: 0.9rem; color: #999;">Performance dashboard — tracking engagement, try-ons, and customer activity across Horizon-enabled stores.</figcaption>
</figure>

<h2 style="color: #fff; margin-top: 3rem; margin-bottom: 1rem;">Where It's Live Today</h2>

<p style="color: #ccc; margin-bottom: 1.5rem;">
Fynd Horizon is already operational across multiple locations:
</p>

<ul style="color: #ccc; line-height: 2; padding-left: 1.5rem;">
  <li><strong>RCP Store</strong> — the first Horizon-enabled Reliance Trends store, live to customers since March 2026</li>
  <li><strong>Mumbai Cluster</strong> — LED wall + interactive kiosk deployed in-store since April 2026</li>
  <li><strong>Tirupur Partner Factory</strong> — 24-hour made-to-order manufacturing cycle running since March 2026</li>
</ul>

<p style="color: #ccc; margin-top: 1.5rem;">
The next public launch is planned for <strong>Nexus Seawoods</strong>, with expansion across more stores in the pipeline.
</p>

<h2 style="color: #fff; margin-top: 3rem; margin-bottom: 1rem;">The Bottom Line</h2>

<p style="color: #ccc; margin-bottom: 1.5rem;">
Fynd Horizon represents a fundamental shift in how retail works. Instead of stores being limited by physical space and pre-ordered inventory, every store becomes an infinite showroom. Customers get access to tens of thousands of styles, see exactly how they'll look, and receive perfectly-fitted garments — all without the waste, returns, and frustration of traditional retail.
</p>

<p style="color: #ccc; margin-bottom: 1.5rem;">
It's not a concept. It's live. It's working. And it's expanding.
</p>

</article>
`;

async function main() {
  const conn = await mysql.createConnection(process.env.DATABASE_URL);
  
  const slug = 'fynd-horizon-the-future-of-ultra-fast-retail';
  const title = 'Fynd Horizon: The Future of Ultra Fast Retail';
  const excerpt = 'Walk into a Reliance Trends store and access 50,000+ styles on a life-size LED wall. Body scan in 3 clicks, virtual try-on in seconds, and doorstep delivery in 30 minutes. Fynd Horizon is redefining retail.';
  const featuredImageUrl = '/manus-storage/fynd-horizon-installation_8fc5d0e7.jpg';
  const category = 'Innovation';
  const tags = JSON.stringify(['Fynd Horizon', 'Ultra Fast Retail', 'Virtual Try-On', 'Made-to-Order', 'Infinite Aisle', 'AI Retail']);
  const author = 'JioCommerce Team';
  const readTime = '6 min read';
  const now = Date.now();

  // Check if a blog post with this slug already exists
  const [existing] = await conn.execute(
    'SELECT id FROM blog_posts WHERE slug = ?',
    [slug]
  );

  if (existing.length > 0) {
    // Update existing
    await conn.execute(
      `UPDATE blog_posts SET title = ?, excerpt = ?, htmlContent = ?, featuredImageUrl = ?, category = ?, tags = ?, author = ?, readTimeMinutes = 6, sectionImages = '[]', updatedAt = NOW() WHERE slug = ?`,
      [title, excerpt, htmlContent, featuredImageUrl, category, tags, author, slug]
    );
    console.log('Updated existing Fynd Horizon blog post');
  } else {
    // Insert new
    await conn.execute(
      `INSERT INTO blog_posts (slug, title, excerpt, content, htmlContent, featuredImageUrl, category, tags, author, readTimeMinutes, sectionImages, status, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 6, '[]', 'published', NOW(), NOW())`,
      [slug, title, excerpt, excerpt, htmlContent, featuredImageUrl, category, tags, author]
    );
    console.log('Inserted new Fynd Horizon blog post');
  }

  await conn.end();
  console.log('Done! Blog post available at: /blog/' + slug);
}

main().catch(e => { console.error(e); process.exit(1); });
