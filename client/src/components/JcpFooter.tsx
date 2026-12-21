import { Footer } from "@/sections";
import type { FooterLinkGroup } from "@/sections/types";

// ─── JCP Icon (small) ────────────────────────────────────────────────────────
function JcpIconLogo() {
  return (
    <div className="flex items-center">
      <img
        src="https://ujfpgehmzxqrdfhreeuj.supabase.co/storage/v1/object/public/media/cdn/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-logo-full-dark_7247525e.webp"
        alt="Jio Commerce Platform"
        className="h-8 w-auto"
      />
    </div>
  );
}

// ─── Link groups ─────────────────────────────────────────────────────────────
const LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: "Products",
    links: [
      { label: "Full JCP Portfolio", href: "/portfolio" },
      { label: "E-Commerce Solutions", href: "/ecommerce-solutions" },
      { label: "In-Store Commerce", href: "/in-store-commerce" },
      { label: "OmniPOS", href: "/omni-pos" },
      { label: "Order Management", href: "/order-management-system" },
      { label: "Catalog Management", href: "/catalog-management" },
      { label: "Warehouse Management", href: "/warehouse-management" },
      { label: "Transport Management", href: "/transport-management" },
      { label: "Marketing & Promotions", href: "/marketing-and-promotions" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "AI for Commerce", href: "/ai-for-commerce" },
      { label: "Inventory Aggregation", href: "/inventory-aggregation" },
      { label: "Global Commerce", href: "/global-commerce" },
      { label: "Supply Chain & Logistics", href: "/supply-chain-logistics" },
      { label: "Cart & Checkout", href: "/cart-and-checkout" },
      { label: "Returns & Refunds", href: "/returns-and-refunds" },
      { label: "Fulfillment Optimization", href: "/fulfillment-optimization" },
      { label: "Endless Aisle", href: "/endless-aisle" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Buyer Guides & Industries", href: "/resources" },
      { label: "Blog", href: "/blog" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Update Log", href: "/update-log" },
      { label: "Architecture", href: "/architecture" },
      { label: "Professional Services", href: "/professional-services" },
      { label: "Editions 2026", href: "/editions/2026" },
      { label: "Editions 2025", href: "/editions/2025" },
      { label: "Editions 2024", href: "/editions/2024" },
      { label: "Status", href: "/status" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Contact Us", href: "/contact-us" },
      { label: "Products", href: "/products" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
];

// ─── Main export ─────────────────────────────────────────────────────────────
export default function JcpFooter() {
  return (
    <Footer
      logo={<JcpIconLogo />}
      tagline="Connect storefronts, stores, orders and retail operations with JCP commerce software, AI and automation."
      linkGroups={LINK_GROUPS}
      legalLinks={[
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms & Conditions", href: "/terms" },
      ]}
      copyright={`© ${new Date().getFullYear()} Shopsense Retail Technologies Limited`}
    />
  );
}
