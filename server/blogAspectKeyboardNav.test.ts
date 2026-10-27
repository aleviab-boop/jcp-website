import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const homeSrc = readFileSync(resolve(__dirname, '../client/src/pages/Home.tsx'), 'utf-8');
const blogSrc = readFileSync(resolve(__dirname, '../client/src/pages/Blog.tsx'), 'utf-8');
const navSrc = readFileSync(resolve(__dirname, '../client/src/sections/Navigation/index.tsx'), 'utf-8');

describe('Blog tile aspect ratio improvements', () => {
  it('Homepage blog tiles should use fixed height for full container fill', () => {
    // The blog card image container should use a fixed height with object-cover
    expect(homeSrc).toContain('object-cover');
    expect(homeSrc).toContain('height: "240px"');
  });

  it('Homepage blog tile images should use object-cover', () => {
    expect(homeSrc).toContain('object-cover');
  });

  it('Blog page featured post should use fixed height for full container fill', () => {
    expect(blogSrc).toContain('object-cover');
    expect(blogSrc).toContain("minHeight: '280px'");
  });

  it('Blog page grid card images should use object-cover with fixed height', () => {
    expect(blogSrc).toContain('object-cover');
    expect(blogSrc).toContain("height: '220px'");
  });

  it('Blog page grid cards should not use h-auto with object-fit contain', () => {
    // The old pattern should be removed
    expect(blogSrc).not.toContain("objectFit: \"contain\"");
  });

  it('Homepage blog cards should have fully rounded corners', () => {
    expect(homeSrc).toContain('rounded-xl');
  });

  it('Blog page grid cards should have fully rounded corners', () => {
    expect(blogSrc).toContain('rounded-xl');
  });
});

describe('Keyboard navigation for navbar dropdowns', () => {
  it('should track both disclosure buttons and direct navigation links', () => {
    expect(navSrc).toContain('navButtonsRef');
    expect(navSrc).toMatch(/useRef<\s*\(HTMLButtonElement\s*\|\s*HTMLAnchorElement\s*\|\s*null\)\[\]\s*>\(\[\]\)/);
  });

  it('should have megaMenuRef for the dropdown panel', () => {
    expect(navSrc).toContain('megaMenuRef');
  });

  it('should have handleNavKeyDown callback for top-level nav buttons', () => {
    expect(navSrc).toContain('handleNavKeyDown');
  });

  it('should handle ArrowRight key to move to next nav item', () => {
    expect(navSrc).toMatch(/case\s+["']ArrowRight["']\s*:/);
    expect(navSrc).toMatch(/ArrowRight.*nextIndex.*focus/s);
  });

  it('should handle ArrowLeft key to move to previous nav item', () => {
    expect(navSrc).toMatch(/case\s+["']ArrowLeft["']\s*:/);
    expect(navSrc).toMatch(/ArrowLeft.*prevIndex.*focus/s);
  });

  it('should use ArrowDown to focus the dropdown and native button activation for Enter/Space', () => {
    const topLevelHandler = navSrc.slice(navSrc.indexOf('const handleNavKeyDown'), navSrc.indexOf('const handleMegaMenuKeyDown'));
    expect(navSrc).toMatch(/case\s+["']ArrowDown["']\s*:/);
    expect(topLevelHandler).not.toMatch(/case\s+["']Enter["']\s*:/);
    expect(topLevelHandler).not.toMatch(/case\s+["'] ["']\s*:/);
    expect(navSrc).toMatch(/<button\b[^>]*type="button"/);
  });

  it('should handle Escape key to close dropdown', () => {
    expect(navSrc).toMatch(/case\s+["']Escape["']\s*:/);
  });

  it('should have handleMegaMenuKeyDown for keyboard nav inside the dropdown', () => {
    expect(navSrc).toContain('handleMegaMenuKeyDown');
  });

  it('should focus first mega-menu item when opening with keyboard', () => {
    expect(navSrc).toContain('requestAnimationFrame');
    expect(navSrc).toMatch(/megaMenuRef\.current\?\.querySelector/);
  });

  it('should expose disclosure controls and expanded state on nav buttons', () => {
    expect(navSrc).toContain('aria-controls');
    expect(navSrc).toContain('aria-expanded');
    expect(navSrc).not.toMatch(/role=["']menuitem["']/);
  });

  it('should use a labelled navigation landmark rather than an application menubar', () => {
    expect(navSrc).toMatch(/<nav\b[^>]*aria-label=["']Main navigation["']/);
    expect(navSrc).not.toMatch(/role=["']menubar["']/);
  });

  it('should expose the disclosure panel as a labelled region', () => {
    expect(navSrc).toMatch(/role=["']region["']/);
    expect(navSrc).toContain('aria-label={`${openLabel} submenu`}');
    expect(navSrc).not.toMatch(/role=["']menu["']/);
  });

  it('should bind onKeyDown to nav buttons', () => {
    expect(navSrc).toMatch(/onKeyDown=\{\s*\(?e\)?\s*=>\s*handleNavKeyDown\(e,\s*index,\s*item\)\s*\}/);
  });

  it('should bind onKeyDown to mega-menu panel', () => {
    expect(navSrc).toContain('onKeyDown={handleMegaMenuKeyDown}');
  });

  it('should support ArrowUp/ArrowDown inside mega-menu to cycle through focusable items', () => {
    // The mega-menu handler should query focusable elements
    expect(navSrc).toMatch(/megaMenuRef\.current\?\.querySelectorAll(?:<[^>]+>)?\(\s*["']a\[href\],\s*button/);
  });

  it('should support ArrowLeft/ArrowRight inside mega-menu to switch between dropdowns', () => {
    // The mega-menu handler should handle left/right to switch top-level items
    const megaMenuHandler = navSrc.substring(navSrc.indexOf('handleMegaMenuKeyDown'));
    expect(megaMenuHandler).toMatch(/["']ArrowRight["']/);
    expect(megaMenuHandler).toMatch(/["']ArrowLeft["']/);
  });
});
