import mysql from 'mysql2/promise';

const conn = await mysql.createConnection(process.env.DATABASE_URL);

const htmlContent = `
<h2 id="section-0">The Problem with Modern Wardrobes</h2>

<p>We've all been there — standing in front of a closet full of clothes, muttering, "I have nothing to wear."</p>

<p>Online shopping has only made it worse. Orders arrive from AJIO, Myntra, Amazon, and other platforms, get worn once or twice, and then disappear into the back of a drawer. We forget what we own, repeat the same few outfits, and keep buying duplicates of things already sitting in our wardrobe.</p>

<p><strong>StyleOS was built to fix exactly that.</strong></p>

<h2 id="section-1">What is StyleOS?</h2>

<p>StyleOS is an AI-powered digital closet that turns your scattered wardrobe into a smart, organized, living closet on your phone.</p>

<p>Think of it as <strong>Spotify for your clothes</strong> — every item catalogued, every outfit suggested, and every wardrobe gap surfaced before you overspend again.</p>

<p>It brings the kind of personalization usually reserved for luxury stylists to anyone with a smartphone, helping users make better use of what they already own while shopping more intentionally.</p>

<h2 id="section-2">The Core Experience</h2>

<h3>Auto-Sync Your Purchases</h3>

<p>Connect your shopping accounts from platforms like AJIO, Myntra, or Amazon, and your new clothes flow directly into your digital closet — no manual entry, no spreadsheets.</p>

<p>For items you already own, simply snap a photo. The AI detects the category, color, fabric, and even occasion-fit, making wardrobe digitization effortless.</p>

<figure style="margin: 2rem auto; text-align: center;">
<img src="/manus-storage/blog-closet-wardrobe_c131ab23.png" alt="StyleOS My Closet view showing 37 items organized with search, batch upload, and category tags" style="max-width: 360px; width: 100%; border-radius: 16px; box-shadow: 0 8px 32px rgba(0,0,0,0.3); display: block; margin: 0 auto;" />
<figcaption style="margin-top: 0.75rem; font-size: 0.875rem; color: #94a3b8;">The My Closet interface — items auto-synced, each tagged with category, style attributes, and occasion fit.</figcaption>
</figure>

<figure style="margin: 2rem auto; text-align: center;">
<img src="/manus-storage/blog-closet-filter_02947a0c.png" alt="StyleOS Filter by Category showing All, Tops, Bottoms, Outerwear, Footwear, Dresses, Accessories, Activewear" style="max-width: 360px; width: 100%; border-radius: 16px; box-shadow: 0 8px 32px rgba(0,0,0,0.3); display: block; margin: 0 auto;" />
<figcaption style="margin-top: 0.75rem; font-size: 0.875rem; color: #94a3b8;">Filter by Category — quickly narrow down your wardrobe by clothing type with one tap.</figcaption>
</figure>

<h3>An AI Stylist That Actually Knows You</h3>

<p>The built-in AI Stylist is not a generic chatbot. It understands your skin tone, body type, style vibe, gender preference, and the actual contents of your wardrobe.</p>

<p>Ask, "What should I wear to a Diwali dinner?" and StyleOS builds a real outfit using clothes you already own. It can also help visualize the look on a personalized model using your reference photo, making outfit planning more relatable and practical.</p>

<figure style="margin: 2rem auto; text-align: center;">
<img src="/manus-storage/blog-ai-stylist_f16df192.png" alt="StyleOS AI Stylist with occasion presets - Date Night, Office, Casual, Party, Workout, Formal" style="max-width: 360px; width: 100%; border-radius: 16px; box-shadow: 0 8px 32px rgba(0,0,0,0.3); display: block; margin: 0 auto;" />
<figcaption style="margin-top: 0.75rem; font-size: 0.875rem; color: #94a3b8;">AI Stylist — choose from occasion presets or describe your own in natural language.</figcaption>
</figure>

<h3>Mix, Match, and Discover</h3>

<p>The Outfit Mixer works like a slot machine for your wardrobe — spin through tops, bottoms, dresses, and layers to discover combinations you may not have thought of.</p>

<p>The outfit engine considers color harmony, formality, occasion, and pattern rules, so the suggestions are not just random — they actually work.</p>

<h3>Smart Wardrobe Gap Detection</h3>

<p>StyleOS analyzes what is missing from your wardrobe — a versatile white shirt, festive ethnic wear, a monsoon-ready jacket, or everyday basics — and helps you identify real gaps instead of encouraging impulse purchases.</p>

<p>When users do shop, the recommendations are more intentional and aligned with their body type, existing wardrobe, and lifestyle needs.</p>

<h2 id="section-3">Insights That Change Behavior</h2>

<p>StyleOS helps users understand how they actually use their wardrobe through practical insights such as:</p>

<ul>
<li><strong>Cost-per-wear for every item</strong> — see which ₹3,000 kurta was worth it and which ₹500 tee never left the hanger.</li>
<li><strong>Unused items tracker</strong> — gentle nudges to rewear, restyle, or donate.</li>
<li><strong>Spending breakdowns</strong> by category, month, and brand.</li>
</ul>

<p>These insights turn fashion from guesswork into a more conscious, data-backed habit.</p>

<h2 id="section-4">Context-Aware Daily Outfits</h2>

<p>StyleOS goes beyond static wardrobe logging. It suggests daily outfits based on weather, upcoming calendar events, personal preferences, and occasion needs.</p>

<p>Users can plan looks for workdays, festivals, weddings, vacations, or casual outings. Lookbooks provide inspiration, while a follow-based community feed lets users share outfits with people they actually know.</p>

<h2 id="section-5">What Makes StyleOS Different</h2>

<p>Most wardrobe apps stop at "log your clothes." StyleOS goes further.</p>

<h3>India-First Occasion Intelligence</h3>

<p>Diwali, weddings, sangeets, pujas, office parties, and family functions are treated as first-class styling moments — not afterthoughts.</p>

<h3>Real Items, Real You</h3>

<p>StyleOS works with your actual clothes and your personal style profile, making outfit suggestions feel useful, realistic, and personal.</p>

<h3>Privacy by Default</h3>

<p>Community content is follow-gated, and features like voice input, background removal, and personalized visual previews are opt-in.</p>

<h3>Tactile, Minimal Design</h3>

<p>The experience is designed to feel clean, premium, and easy to use — like flipping through a real wardrobe, but smarter.</p>

<h2 id="section-6">Why It Matters</h2>

<p>Fast fashion thrives on forgetting.</p>

<p>StyleOS is built on the opposite idea — that when people can actually see what they own, understand how they wear it, and style it intelligently, they buy less, wear more, and feel better in their clothes.</p>

<p>It is not just a wardrobe app.</p>

<p><strong>It is a quiet rebellion against overconsumption, dressed up as your new favorite stylist.</strong></p>
`;

await conn.execute(
  "UPDATE blog_posts SET htmlContent = ? WHERE slug = 'styleos-your-wardrobe-reimagined-by-ai'",
  [htmlContent.trim()]
);

console.log('Blog post HTML rebuilt successfully');
console.log('Contains closet-wardrobe:', htmlContent.includes('blog-closet-wardrobe'));
console.log('Contains closet-filter:', htmlContent.includes('blog-closet-filter'));
console.log('Contains ai-stylist:', htmlContent.includes('blog-ai-stylist'));
console.log('Contains stylist-tryon:', htmlContent.includes('blog-stylist-tryon'));

await conn.end();
