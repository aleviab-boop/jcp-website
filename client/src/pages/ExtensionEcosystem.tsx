import SiteLayout from "@/components/SiteLayout";
import { useState, useMemo } from "react";
import { Search, X, ExternalLink, Puzzle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Extension data scraped from jiocommerce-v2.webflow.io/extension-ecosystem
const EXTENSIONS = [
  {
    name: "SEO Plus",
    description: "Elevate Your E-commerce, Dominate SEO, and Amplify Sales!",
    image: "/manus-storage/seo-plus_cf59fe45.png",
    category: "Marketing",
    slug: "seo-plus"
  },
  {
    name: "Product Recommendation",
    description: "Sell more with Product Recommendation, Unlock your perfect pick!",
    image: "/manus-storage/product-recommendation_0f1cfd4d.png",
    category: "Upselling & Cross-selling",
    slug: "product-recommendation"
  },
  {
    name: "PixelBin: AI Image Transformations",
    description: "Unleash the Full Potential of your Digital Assets with AI",
    image: "/manus-storage/pixelbin-ai-image-transformations_51069397.avif",
    category: "Merchandising",
    slug: "pixelbin-ai-image-transformations"
  },
  {
    name: "Announcement Bar",
    description: "Skyrocket your website's engagement and sales with Announcement Bar",
    image: "/manus-storage/announcement-bar_945f1768.avif",
    category: "Marketing",
    slug: "announcement-bar"
  },
  {
    name: "Google Tag Manager",
    description: "Boost conversions using Google Tag Manager. Easily manage tags for tracking & analytics, zero coding",
    image: "/manus-storage/google-tag-manager_60bec650.avif",
    category: "Marketing",
    slug: "google-tag-manager"
  },
  {
    name: "JCP Platform Packaging",
    description: "Now sellers can order packaging material directly from JCP Platform.",
    image: "/manus-storage/jcp-platform-packaging_5048e870.avif",
    category: "Fulfillment",
    slug: "jcp-platform-packaging"
  },
  {
    name: "Browntape",
    description: "Browntape Aggregator extension acts as a gateway for Browntape to update Inventory (Quantity + Price)",
    image: "/manus-storage/browntape_12bc6c3f.avif",
    category: "Inventory",
    slug: "browntape"
  },
  {
    name: "AJIO VMS",
    description: "Sell on AJIO marketplace with real-time inventory and order sync",
    image: "/manus-storage/ajio-vms_1c1cac99.avif",
    category: "Channel Management",
    slug: "ajio-vms"
  },
  {
    name: "Bulk Coupons Generator",
    description: "Generate thousands of unique coupon codes instantly",
    image: "/manus-storage/bulk-coupons-generator_d9e4f8dc.avif",
    category: "Marketing",
    slug: "bulk-coupons-generator"
  },
  {
    name: "SaleAssist - Reels",
    description: "Embed floating video widgets on your site to boost engagement and user interaction.",
    image: "/manus-storage/saleassist-reels_f60b7bff.avif",
    category: "Conversion",
    slug: "saleassist-reels"
  },
  {
    name: "Quinn Shoppable Videos, Reels",
    description: "Increase conversion with shoppable videos and reels",
    image: "/manus-storage/quinn-shoppable-videos-reels_4c0e266b.avif",
    category: "Conversion",
    slug: "quinn-shoppable-videos-reels"
  },
  {
    name: "Shopify",
    description: "Sell on Shopify Marketplace with realtime inventory & order sync",
    image: "/manus-storage/shopify_f1868a27.avif",
    category: "Channel Management",
    slug: "shopify"
  },
  {
    name: "Google Analytics",
    description: "Track website traffic with the Google Analytics (GA4)",
    image: "/manus-storage/google-analytics_c1c11450.avif",
    category: "Marketing",
    slug: "google-analytics"
  },
  {
    name: "Smart Nudges",
    description: "Boost Trust & Sales: Harness Instant Social Proof and FOMO Nudges!",
    image: "/manus-storage/smart-nudges_6c14b628.avif",
    category: "Conversion",
    slug: "smart-nudges"
  },
  {
    name: "Sentry Alerts",
    description: "Get real time insights of errors and crashes in your Sales Channel website using Sentry",
    image: "/manus-storage/sentry-alerts_edde3950.avif",
    category: "Marketing",
    slug: "sentry-alerts"
  },
  {
    name: "Google Catalogue",
    description: "Export catalog products in Google compatible format",
    image: "/manus-storage/google-catalogue_1cef79d7.avif",
    category: "Channel Management",
    slug: "google-catalogue"
  },
  {
    name: "EasyEcom",
    description: "Effortlessly manage e-commerce with real-time inventory and order sync",
    image: "/manus-storage/easyecom_6941ccaf.avif",
    category: "Inventory",
    slug: "easyecom"
  },
  {
    name: "Google Shopping Center",
    description: "This enables online sellers to showcase product availability as well as inventory exposure on Google",
    image: "/manus-storage/google-shopping-center_ab15282e.avif",
    category: "Channel Management",
    slug: "google-shopping-center"
  },
  {
    name: "Amazon Direct Fulfillment",
    description: "Start selling your products seamlessly with Amazon Vendor Direct Fulfillment",
    image: "/manus-storage/amazon-direct-fulfillment_7dcab202.avif",
    category: "Channel Management",
    slug: "amazon-direct-fulfillment"
  },
  {
    name: "Tatacliq",
    description: "Sell your fashion products on the Tatacliq marketplace",
    image: "/manus-storage/tatacliq_7d66c36e.avif",
    category: "Channel Management",
    slug: "tatacliq"
  },
  {
    name: "Nykaa",
    description: "Sell on Nykaa Marketplace with realtime inventory & order sync",
    image: "/manus-storage/nykaa_c6a2c9fc.avif",
    category: "Channel Management",
    slug: "nykaa"
  },
  {
    name: "Freshdesk Integration",
    description: "CRM Ticketing tool which helps the business to handle the customer issues or complaints with tickets",
    image: "/manus-storage/freshdesk-integration_281f764e.avif",
    category: "Customer Service",
    slug: "freshdesk-integration"
  },
  {
    name: "GlamAR Virtual Try On",
    description: "Empower Customers to Try Before They Buy with AI-powered AR Try-Ons",
    image: "/manus-storage/glamar-virtual-try-on_b0d2c91d.avif",
    category: "Conversion",
    slug: "glamar-virtual-try-on"
  }
];

const CATEGORIES = [
  "All",
  "Marketing",
  "Channel Management",
  "Conversion",
  "Inventory",
  "Fulfillment",
  "Merchandising",
  "Customer Service",
  "Upselling & Cross-selling",
  "Source & Selling Product"
];

const CATEGORY_COLORS: Record<string, string> = {
  "Marketing": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Channel Management": "bg-purple-500/10 text-purple-400 border-purple-500/20",
  "Conversion": "bg-green-500/10 text-green-400 border-green-500/20",
  "Inventory": "bg-amber-500/10 text-amber-400 border-amber-500/20",
  "Fulfillment": "bg-rose-500/10 text-rose-400 border-rose-500/20",
  "Merchandising": "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  "Customer Service": "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  "Upselling & Cross-selling": "bg-orange-500/10 text-orange-400 border-orange-500/20",
  "Source & Selling Product": "bg-teal-500/10 text-teal-400 border-teal-500/20",
};

export default function ExtensionEcosystem() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredExtensions = useMemo(() => {
    return EXTENSIONS.filter((ext) => {
      const matchesCategory = selectedCategory === "All" || ext.category === selectedCategory;
      const matchesSearch = searchQuery === "" || 
        ext.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ext.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: EXTENSIONS.length };
    EXTENSIONS.forEach((ext) => {
      counts[ext.category] = (counts[ext.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0a0f1e] via-[#0d1528] to-[#111827] pt-32 pb-16">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        </div>
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/70 mb-6">
              <Puzzle className="w-4 h-4 text-blue-400" />
              Extension Ecosystem
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
              Browse Extensions For{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Online Business
              </span>
            </h1>
            <p className="text-lg text-white/60 leading-relaxed max-w-2xl mx-auto">
              Supercharge your commerce platform with 23+ pre-built extensions across marketing, 
              channel management, conversion optimization, and more.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Search Section */}
      <section className="bg-[#111827] border-b border-white/5 sticky top-0 z-30">
        <div className="container py-4">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Category Pills */}
            <div className="flex flex-wrap gap-2 flex-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                      : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/80"
                  }`}
                >
                  {cat}
                  {categoryCounts[cat] ? (
                    <span className="ml-1.5 text-xs opacity-70">({categoryCounts[cat]})</span>
                  ) : null}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                placeholder="Search extensions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Extensions Grid */}
      <section className="bg-[#111827] py-12 min-h-[60vh]">
        <div className="container">
          {/* Results count */}
          <div className="mb-6 text-sm text-white/50">
            Showing {filteredExtensions.length} of {EXTENSIONS.length} extensions
            {selectedCategory !== "All" && (
              <span> in <span className="text-white/70 font-medium">{selectedCategory}</span></span>
            )}
          </div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            {filteredExtensions.length > 0 ? (
              <motion.div
                key={selectedCategory + searchQuery}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {filteredExtensions.map((ext, idx) => (
                  <motion.div
                    key={ext.slug}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    className="group relative bg-white/[0.03] border border-white/[0.06] rounded-2xl p-5 hover:bg-white/[0.06] hover:border-white/[0.12] transition-all duration-300 hover:shadow-lg hover:shadow-black/20"
                  >
                    {/* Card Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
                        <img
                          src={ext.image}
                          alt={ext.name}
                          className="w-10 h-10 object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                            (e.target as HTMLImageElement).parentElement!.innerHTML = `<div class="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-white/60 text-lg font-bold">${ext.name[0]}</div>`;
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-white font-semibold text-base leading-tight mb-1 truncate">
                          {ext.name}
                        </h3>
                        <span className={`inline-flex px-2 py-0.5 rounded-md text-xs font-medium border ${CATEGORY_COLORS[ext.category] || "bg-gray-500/10 text-gray-400 border-gray-500/20"}`}>
                          {ext.category}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-white/50 text-sm leading-relaxed line-clamp-2 mb-4">
                      {ext.description}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
                      <span className="text-xs text-white/30">Free</span>
                      <span className="inline-flex items-center gap-1 text-xs text-blue-400 group-hover:text-blue-300 transition-colors">
                        Learn more <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
                  <Search className="w-7 h-7 text-white/30" />
                </div>
                <h3 className="text-white/70 text-lg font-medium mb-2">No extensions found</h3>
                <p className="text-white/40 text-sm">
                  Try adjusting your search or filter criteria
                </p>
                <button
                  onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
                  className="mt-4 px-4 py-2 rounded-lg bg-blue-500/10 text-blue-400 text-sm hover:bg-blue-500/20 transition-colors"
                >
                  Reset filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-b from-[#111827] to-[#0a0f1e] py-16">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/10 p-10 md:p-14 text-center">
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Build Your Own Extension
              </h2>
              <p className="text-white/60 text-lg max-w-2xl mx-auto mb-8">
                Leverage our developer SDK to build custom integrations and publish them to the marketplace. 
                Reach thousands of merchants and grow your business.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="/contact-us"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0a0f1e] font-semibold text-sm hover:bg-white/90 transition-colors"
                >
                  Get Started <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="/architecture"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white border border-white/20 font-semibold text-sm hover:bg-white/15 transition-colors"
                >
                  View Documentation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
