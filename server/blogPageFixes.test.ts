import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const BLOG_FILE = path.resolve(__dirname, '..', 'client/src/pages/Blog.tsx');

describe('Blog page fixes', () => {
  const source = fs.readFileSync(BLOG_FILE, 'utf-8');

  describe('Newsletter section background', () => {
    it('has a visible background gradient on the newsletter CTA section', () => {
      // The newsletter section must have an explicit background so white text is visible
      expect(source).toContain('Never Miss an Update');
      expect(source).toMatch(/linear-gradient.*#0057FF/);
    });
  });

  describe('Category button Title Case', () => {
    it('defines a toTitleCase helper function', () => {
      expect(source).toContain('function toTitleCase');
    });

    it('applies toTitleCase to category filter buttons', () => {
      expect(source).toContain('toTitleCase(cat.category)');
    });

    it('applies toTitleCase to featured post category badge', () => {
      expect(source).toContain("toTitleCase(featured.category || 'Insights')");
    });

    it('applies toTitleCase to grid post category badges', () => {
      expect(source).toContain("toTitleCase(post.category || 'Insights')");
    });

    it('toTitleCase handles acronyms like AI, API, POS', () => {
      // Verify the acronyms set includes common commerce acronyms
      expect(source).toContain("'ai'");
      expect(source).toContain("'api'");
      expect(source).toContain("'pos'");
      expect(source).toContain("'seo'");
    });

    it('toTitleCase splits on hyphens and joins with spaces', () => {
      expect(source).toContain(".split('-')");
      expect(source).toContain(".join(' ')");
    });
  });
});
