import { Twitter, Linkedin, Youtube, Github } from "lucide-react";
import { Footer } from "@/sections";
import type { FooterLinkGroup } from "@/sections/types";

// ─── JCP Icon (small) ────────────────────────────────────────────────────────
function JcpIconLogo() {
  return (
    <div className="flex items-center">
      <img
        src="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/jcp-logo-full_1a609c48.webp"
        alt="Jio Commerce Platform"
        className="h-8 w-auto brightness-0 invert"
      />
    </div>
  );
}

// ─── Link groups ─────────────────────────────────────────────────────────────
const LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: "Platform",
    links: [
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
      { label: "Blog", href: "/blog" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Update Log", href: "/update-log" },
      { label: "Architecture", href: "/architecture" },
      { label: "Professional Services", href: "/professional-services" },
      { label: "Editions 2025", href: "https://www.jiocommerce.io/editions/2025" },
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
      tagline="The enterprise commerce platform powering India's fastest-growing retail brands. AI-driven, omnichannel, and built for scale."
      linkGroups={LINK_GROUPS}
      socialLinks={[
        { icon: <Twitter className="w-4 h-4" />, href: "https://twitter.com/jiocommerce", label: "Twitter" },
        { icon: <Linkedin className="w-4 h-4" />, href: "https://linkedin.com", label: "LinkedIn" },
        { icon: <Youtube className="w-4 h-4" />, href: "https://youtube.com", label: "YouTube" },
        { icon: <Github className="w-4 h-4" />, href: "https://github.com", label: "GitHub" },
      ]}
      legalLinks={[
        { label: "Privacy Policy", href: "#" },
        { label: "Terms & Conditions", href: "#" },
      ]}
      copyright={`© ${new Date().getFullYear()} Shopsense Retail Technologies Limited`}
    />
  );
}
