# Products and Solutions navigation

Local implementation, 26 October 2026.

Products now exposes the five retail stages and all 29 portfolio entries, with a sixth group for existing platform and AI tools. Solutions is organized around business goals, industries, retail operations and platform/integration needs. Existing destinations are preserved; buyer guides and portfolio overviews are explicit next steps.

The desktop disclosure uses a numbered category rail, descriptive two-column links, a navy featured panel and directory shortcuts. Mobile uses the same data in grouped accordions. The JCP font, palette and shared navigation remain consistent. Menu links use the existing router and mark the current destination.

Menus open by click or keyboard. Escape returns focus to the trigger; outside clicks and focus leaving the header dismiss desktop menus. Homepage navigation reveals on keyboard focus. Mobile navigation contains focus, makes the page content inert, restores scrolling on close and resets when crossing the desktop breakpoint. Request a Demo closes the mobile overlay before opening its dialog.

Data: client/src/content/navigationMenus.ts. Component: client/src/components/PortfolioMegaMenu.tsx, with eagerly loaded scoped CSS. Rendering is integrated through the reusable Navigation component's renderPanel slot.

Build and typecheck passed; 135 focused navigation, SEO, discovery and analytics tests passed. Existing source-based navigation assertions were adjusted for formatting and the intended disclosure semantics. All 40 category/viewport checks passed at 1440px, 1024px, 390px and 360px, including keyboard dismissal, mobile navigation and scroll restoration. Browser evidence and category/link checks are recorded in local-review/navigation-overhaul/.

Nothing has been published externally.
