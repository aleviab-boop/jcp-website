import SiteLayout from "@/components/SiteLayout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ShoppingCart, Store, Package, Truck, RefreshCw, Globe, BarChart3, Megaphone, Zap, Layers } from "lucide-react";

const solutions = [
  { icon: ShoppingCart, title: "eCommerce Solutions", description: "Launch and scale your online store with a unified commerce platform built for enterprise.", href: "/ecommerce-solutions", color: "text-[#3635F1]" },
  { icon: Store, title: "In-Store Commerce", description: "Bridge online and offline retail with smart POS, endless aisle, and unified inventory.", href: "/in-store-commerce", color: "text-[#6464FF]" },
  { icon: Package, title: "Order Management", description: "Intelligent order routing, fulfillment orchestration, and real-time tracking.", href: "/order-management-system", color: "text-[#3635F1]" },
  { icon: Truck, title: "Warehouse Management", description: "Optimize warehouse operations with AI-powered slotting, picking, and automation.", href: "/warehouse-management", color: "text-[#6464FF]" },
  { icon: Truck, title: "Transport Management", description: "End-to-end freight management with carrier integration and route optimization.", href: "/transport-management", color: "text-yellow-500" },
  { icon: RefreshCw, title: "Returns & Refunds", description: "Turn returns into loyalty with automated reverse logistics and instant refunds.", href: "/returns-and-refunds", color: "text-[#3635F1]" },
  { icon: Globe, title: "Global Commerce", description: "Multi-currency, multi-language cross-border commerce for international expansion.", href: "/global-commerce", color: "text-[#6464FF]" },
  { icon: Layers, title: "Supply Chain & Logistics", description: "End-to-end supply chain visibility from supplier to customer.", href: "/supply-chain-logistics", color: "text-[#3635F1]" },
  { icon: Megaphone, title: "Marketing & Promotions", description: "Drive growth with targeted campaigns, loyalty programs, and abandoned cart recovery.", href: "/marketing-and-promotions", color: "text-yellow-500" },
  { icon: Zap, title: "AI for Commerce", description: "ML-powered recommendations, search, pricing, and demand forecasting.", href: "/ai-for-commerce", color: "text-[#3635F1]" },
  { icon: BarChart3, title: "Inventory Aggregation", description: "Unified inventory visibility across all channels, warehouses, and stores.", href: "/inventory-aggregation", color: "text-[#6464FF]" },
  { icon: Package, title: "Fulfillment Optimization", description: "Optimize fulfillment costs and speed with intelligent node selection.", href: "/fulfillment-optimization", color: "text-[#3635F1]" },
];

export default function Solutions() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#3635F1] via-[#3635F1]/90 to-[#3635F1]/20 text-white py-20 px-6">
      {/* Hero image background */}
      <div
        className="absolute inset-0 bg-cover bg-right bg-no-repeat"
        style={{ backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663478641875/WeQayzpDdkKxCNFyfFfroZ/hero-solutions-THFVg73tnXyXgbZGSmgovP_41350d81.webp)` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to right, rgba(10,15,40,0.97) 0%, rgba(10,15,40,0.88) 38%, rgba(10,15,40,0.55) 60%, rgba(10,15,40,0.15) 100%)" }}
        aria-hidden="true"
      />
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Commerce Solutions</h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Comprehensive solutions for every aspect of modern retail—from online storefronts to in-store experiences, supply chain to last-mile delivery.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((solution) => {
              const Icon = solution.icon;
              return (
                <Link key={solution.title} href={solution.href}>
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                    <CardContent className="p-6">
                      <div className={`w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${solution.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-semibold mb-2">{solution.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4">{solution.description}</p>
                      <span className={`text-sm font-medium flex items-center gap-1 ${solution.color}`}>
                        Learn more <ArrowRight className="w-3 h-3" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-gradient-to-r from-[#3635F1] to-[#6464FF] text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Not Sure Where to Start?</h2>
        <p className="text-white/80 mb-8 max-w-xl mx-auto">
          Our commerce experts will help you identify the right solutions for your specific business needs.
        </p>
        <Link href="/contact-us">
          <Button className="bg-white text-[#3635F1] hover:bg-white/90">
            Talk to an Expert <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </section>
    </SiteLayout>
  );
}
