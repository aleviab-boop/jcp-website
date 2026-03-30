import { Link } from "wouter";
import { Twitter, Linkedin, Youtube, Github } from "lucide-react";

const FOOTER_LINKS = {
  Platform: [
    { label: "E-Commerce Solutions", href: "/ecommerce-solutions" },
    { label: "In-Store Commerce", href: "/in-store-commerce" },
    { label: "OmniPOS", href: "/omni-pos" },
    { label: "Order Management", href: "/order-management-system" },
    { label: "Catalog Management", href: "/catalog-management" },
    { label: "Warehouse Management", href: "/warehouse-management" },
    { label: "Transport Management", href: "/transport-management" },
  ],
  Solutions: [
    { label: "AI for Commerce", href: "/ai-for-commerce" },
    { label: "Inventory Aggregation", href: "/inventory-aggregation" },
    { label: "Global Commerce", href: "/global-commerce" },
    { label: "Supply Chain & Logistics", href: "/supply-chain-logistics" },
    { label: "Cart & Checkout", href: "/cart-and-checkout" },
    { label: "Returns & Refunds", href: "/returns-and-refunds" },
    { label: "Fulfillment Optimization", href: "/fulfillment-optimization" },
    { label: "Endless Aisle", href: "/endless-aisle" },
  ],
  Resources: [
    { label: "Blog", href: "/blog" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Architecture", href: "/architecture" },
    { label: "Professional Services", href: "/professional-services" },
    { label: "Editions 2025", href: "https://www.jiocommerce.io/editions/2025", external: true },
    { label: "Editions 2024", href: "https://www.jiocommerce.io/editions/2024", external: true },
    { label: "Status", href: "/status" },
  ],
  Company: [
    { label: "About Us", href: "/about-us" },
    { label: "Contact Us", href: "/contact-us" },
    { label: "Products", href: "/products" },
  ],
};

export default function SiteFooter() {
  return (
    <footer style={{ background: "#F7F8FA" }} className="text-gray-800 border-t border-gray-200">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <svg className="h-8 w-auto" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#jcp-footer-clip)">
                  <path d="M2.85303 15.4043V28.3589C2.85423 30.4277 3.95763 32.3393 5.74983 33.3737L9.91083 35.7761V19.4783" fill="#3635F1"/>
                  <path d="M31.0824 15.4038L19.8636 8.92619C18.0714 7.89179 15.864 7.89179 14.0718 8.92619L2.85303 15.4044L9.91083 19.4784L16.9692 15.4038L24.0258 19.4772L31.0836 15.4032L31.0824 15.4038Z" fill="#6464FF"/>
                  <path d="M38.0897 43.9256L24.0245 35.8046V27.6416L16.9673 23.5664V36.524C16.9673 38.5916 18.0689 40.502 19.8587 41.537L31.0325 47.9996L38.0903 43.925L38.0897 43.9256Z" fill="#F5A920"/>
                  <path d="M31.0322 39.8498V48.0002L42.2516 41.5226C44.0432 40.4882 45.1472 38.5766 45.1472 36.5072V31.7012L31.0322 39.8498" fill="#FFD747"/>
                  <path d="M38.09 11.3266V19.4764L31.0322 23.5504V31.6996L42.2516 25.222C44.0432 24.1876 45.1472 22.276 45.1472 20.2066V7.25195L38.0894 11.3266H38.09Z" fill="#1ECAAE"/>
                  <path d="M38.0896 11.3274L23.9746 3.1788L28.1368 0.7758C29.9284 -0.2586 32.1358 -0.2586 33.928 0.7758L45.1474 7.2528L38.0896 11.3274Z" fill="#7AE9D7"/>
                </g>
                <defs>
                  <clipPath id="jcp-footer-clip">
                    <rect width="48" height="48" fill="white"/>
                  </clipPath>
                </defs>
              </svg>
              <span className="font-bold text-base text-gray-900">Jio Commerce <span style={{ color: "#3635F1" }}>Platform</span></span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed mb-6 max-w-xs">
              The enterprise commerce platform powering India's fastest-growing retail brands. AI-driven, omnichannel, and built for scale.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://twitter.com/jiocommerce" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-gray-200 hover:bg-[#3635F1] hover:text-white flex items-center justify-center transition-colors text-gray-600">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-gray-200 hover:bg-[#3635F1] hover:text-white flex items-center justify-center transition-colors text-gray-600">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-gray-200 hover:bg-[#3635F1] hover:text-white flex items-center justify-center transition-colors text-gray-600">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-gray-200 hover:bg-[#3635F1] hover:text-white flex items-center justify-center transition-colors text-gray-600">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    {(link as { external?: boolean }).external ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-[#3635F1] transition-colors">
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className="text-sm text-gray-500 hover:text-[#3635F1] transition-colors">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <svg className="h-5 w-auto" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#jcp-copyright-clip)">
                <path d="M2.85303 15.4043V28.3589C2.85423 30.4277 3.95763 32.3393 5.74983 33.3737L9.91083 35.7761V19.4783" fill="#3635F1"/>
                <path d="M31.0824 15.4038L19.8636 8.92619C18.0714 7.89179 15.864 7.89179 14.0718 8.92619L2.85303 15.4044L9.91083 19.4784L16.9692 15.4038L24.0258 19.4772L31.0836 15.4032L31.0824 15.4038Z" fill="#6464FF"/>
                <path d="M38.0897 43.9256L24.0245 35.8046V27.6416L16.9673 23.5664V36.524C16.9673 38.5916 18.0689 40.502 19.8587 41.537L31.0325 47.9996L38.0903 43.925L38.0897 43.9256Z" fill="#F5A920"/>
                <path d="M31.0322 39.8498V48.0002L42.2516 41.5226C44.0432 40.4882 45.1472 38.5766 45.1472 36.5072V31.7012L31.0322 39.8498" fill="#FFD747"/>
                <path d="M38.09 11.3266V19.4764L31.0322 23.5504V31.6996L42.2516 25.222C44.0432 24.1876 45.1472 22.276 45.1472 20.2066V7.25195L38.0894 11.3266H38.09Z" fill="#1ECAAE"/>
                <path d="M38.0896 11.3274L23.9746 3.1788L28.1368 0.7758C29.9284 -0.2586 32.1358 -0.2586 33.928 0.7758L45.1474 7.2528L38.0896 11.3274Z" fill="#7AE9D7"/>
              </g>
              <defs>
                <clipPath id="jcp-copyright-clip">
                  <rect width="48" height="48" fill="white"/>
                </clipPath>
              </defs>
            </svg>
            <p className="text-sm text-gray-400">
              Copyright © {new Date().getFullYear()} Shopsense Retail Technologies Limited
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-gray-400 hover:text-[#3635F1] transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-gray-400 hover:text-[#3635F1] transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
