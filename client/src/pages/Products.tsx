import SiteLayout from "@/components/SiteLayout";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShoppingCart, Store, Package, BarChart3, Zap, Globe, Layers, Megaphone, Code } from "lucide-react";

const products = [
  {
    category: "Commerce Core",
    items: [
      { icon: ShoppingCart, title: "eCommerce Platform", description: "End-to-end online commerce with catalog, cart, checkout, and payments.", href: "/ecommerce-solutions" },
      { icon: Store, title: "In-Store Commerce", description: "Smart POS, endless aisle, and unified in-store experiences.", href: "/in-store-commerce" },
      { icon: Package, title: "Order Management", description: "Intelligent order routing and fulfillment orchestration.", href: "/order-management-system" },
    ],
  },
  {
    category: "Supply Chain",
    items: [
      { icon: Layers, title: "Warehouse Management", description: "AI-powered warehouse operations and inventory management.", href: "/warehouse-management" },
      { icon: Package, title: "Transport Management", description: "End-to-end freight management and carrier integration.", href: "/transport-management" },
      { icon: Globe, title: "Supply Chain & Logistics", description: "End-to-end supply chain visibility and optimization.", href: "/supply-chain-logistics" },
    ],
  },
  {
    category: "Growth & Marketing",
    items: [
      { icon: Megaphone, title: "Marketing & Promotions", description: "Targeted campaigns, loyalty programs, and cart recovery.", href: "/marketing-and-promotions" },
      { icon: Zap, title: "AI for Commerce", description: "ML-powered recommendations, search, and pricing.", href: "/ai-for-commerce" },
      { icon: BarChart3, title: "Analytics & Insights", description: "Real-time commerce analytics and business intelligence.", href: "/ai-for-commerce" },
    ],
  },
  {
    category: "Platform",
    items: [
      { icon: Code, title: "Modular APIs", description: "Comprehensive REST and GraphQL APIs for custom integrations.", href: "/modular-api" },
      { icon: Layers, title: "Extension Ecosystem", description: "100+ pre-built integrations and marketplace extensions.", href: "/extension-ecosystem" },
      { icon: Globe, title: "Multi-Storefront", description: "Manage multiple brands and markets from one platform.", href: "/multi-storefront" },
    ],
  },
];

export default function Products() {
  return (
    <SiteLayout>
      <section className="bg-gradient-to-br from-[#3635F1] via-[#3635F1]/90 to-[#3635F1]/20 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">JioCommerce Products</h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            A complete suite of commerce products for every aspect of modern retail—from storefront to supply chain.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto space-y-12">
          {products.map((category) => (
            <div key={category.category}>
              <h2 className="text-xl font-bold mb-6 text-[#141414]">{category.category}</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {category.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link key={item.title} href={item.href}>
                      <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                        <CardContent className="p-6">
                          <div className="w-10 h-10 rounded-lg bg-[#3635F1]/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <Icon className="w-5 h-5 text-[#3635F1]" />
                          </div>
                          <h3 className="font-semibold mb-2">{item.title}</h3>
                          <p className="text-muted-foreground text-sm mb-4">{item.description}</p>
                          <span className="text-sm font-medium text-[#3635F1] flex items-center gap-1">
                            Learn more <ArrowRight className="w-3 h-3" />
                          </span>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-6 bg-gradient-to-r from-[#3635F1] to-[#6464FF] text-white text-center">
        <h2 className="text-3xl font-bold mb-4">See the Full Platform in Action</h2>
        <p className="text-white/80 mb-8 max-w-xl mx-auto">
          Get a personalized demo tailored to your specific commerce challenges.
        </p>
        <Link href="/contact-us">
          <Button size="lg" className="bg-white text-[#3635F1] hover:bg-white/90">
            Request a Demo <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </section>
    </SiteLayout>
  );
}
