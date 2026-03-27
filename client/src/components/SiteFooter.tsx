import { Link } from "wouter";
import { Twitter, Linkedin, Youtube, Github } from "lucide-react";

const FOOTER_LINKS = {
  Platform: [
    { label: "E-Commerce Solutions", href: "/ecommerce-solutions" },
    { label: "In-Store Commerce", href: "/in-store-commerce" },
    { label: "OmniPOS", href: "/omni-pos" },
    { label: "Order Management", href: "/order-management" },
    { label: "Catalog Management", href: "/catalog-management" },
    { label: "Warehouse Management", href: "/warehouse-management" },
    { label: "Transport Management", href: "/transport-management" },
    { label: "Marketing & Promotions", href: "/marketing-promotions" },
  ],
  Solutions: [
    { label: "AI for Commerce", href: "/ai-for-commerce" },
    { label: "Inventory Aggregation", href: "/inventory-aggregation" },
    { label: "Global Commerce", href: "/global-commerce" },
    { label: "Supply Chain & Logistics", href: "/supply-chain-logistics" },
    { label: "Cart & Checkout", href: "/cart-checkout" },
    { label: "Returns & Refunds", href: "/return-refund" },
    { label: "Fulfillment Optimization", href: "/fulfillment-optimization" },
    { label: "Endless Aisle", href: "/endless-aisle" },
  ],
  Resources: [
    { label: "Blog", href: "/blog" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Architecture", href: "/architecture" },
    { label: "Professional Services", href: "/professional-services" },
    { label: "Editions 2025", href: "/editions-2025" },
    { label: "Status", href: "/status" },
  ],
  Company: [
    { label: "About Us", href: "/about-us" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact Us", href: "/contact-us" },
    { label: "Products", href: "/products" },
  ],
};

export default function SiteFooter() {
  return (
    <footer style={{ background: "#1a1a1a" }} className="text-white">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <svg className="h-8 w-auto brightness-0 invert" viewBox="0 0 400 370" xmlns="http://www.w3.org/2000/svg">
                <path fill="#3635f1" d="M0,118.7v99.9c0,15.9,8.5,30.7,22.3,38.7l32.1,18.5v-125.6"/>
                <path fill="#6464ff" d="M217.6,118.7l-86.5-49.9c-13.8-8-30.8-8-44.6,0L0,118.7l54.4,31.4,54.4-31.4,54.4,31.4,54.4-31.4Z"/>
                <path fill="#f5a920" d="M271.6,338.6l-108.4-62.6v-62.9s-54.4-31.4-54.4-31.4v99.9c0,15.9,8.5,30.7,22.3,38.6l86.1,49.8,54.4-31.4Z"/>
                <path fill="#ffd747" d="M217.2,307.2v62.8l86.5-49.9c13.8-8,22.3-22.7,22.3-38.7v-37l-108.8,62.8"/>
                <path fill="#1ecaae" d="M271.6,87.3v62.8l-54.4,31.4v62.8l86.5-49.9c13.8-8,22.3-22.7,22.3-38.7V55.9l-54.4,31.4Z"/>
                <path fill="#7ae9d7" d="M271.6,87.3l-108.8-62.8,32.1-18.5c13.8-8,30.8-8,44.6,0l86.5,49.9-54.4,31.4"/>
              </svg>
              <span className="font-bold text-base text-white">Jio Commerce <span style={{ color: "#3635F1" }}>Platform</span></span>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed mb-6 max-w-xs">
              The enterprise commerce platform powering India's fastest-growing retail brands. AI-driven, omnichannel, and built for scale.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://twitter.com/jiocommerce" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} Jio Commerce Platform. All rights reserved. Powered by{" "}
            <a href="https://www.fynd.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
              <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/fynd-logo_2f3dbca6.png" alt="Fynd" className="h-3.5 w-auto brightness-0 invert" />
            </a>
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-white/40 hover:text-white/70 transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-white/40 hover:text-white/70 transition-colors">Terms of Service</a>
            <a href="#" className="text-sm text-white/40 hover:text-white/70 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
