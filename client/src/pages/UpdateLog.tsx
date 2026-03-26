import SiteLayout from "@/components/SiteLayout";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Zap, Shield, Globe, Package } from "lucide-react";

const updates = [
  {
    version: "2025.3",
    date: "March 2025",
    type: "Major Release",
    highlights: [
      "AI-powered demand forecasting with 95%+ accuracy",
      "New OmniPOS mobile app for iOS and Android",
      "GraphQL API v3 with real-time subscriptions",
      "Multi-currency checkout with dynamic conversion",
    ],
  },
  {
    version: "2025.2",
    date: "February 2025",
    type: "Feature Update",
    highlights: [
      "Abandoned cart recovery with WhatsApp integration",
      "Enhanced returns portal with self-service exchanges",
      "Warehouse slotting optimization engine",
      "New dashboard with customizable widgets",
    ],
  },
  {
    version: "2025.1",
    date: "January 2025",
    type: "Feature Update",
    highlights: [
      "Editions 2025 platform launch",
      "Co-Pilot AI assistant for store operations",
      "Enhanced B2B pricing and catalog management",
      "Improved carrier integration with 10 new carriers",
    ],
  },
  {
    version: "2024.4",
    date: "December 2024",
    type: "Major Release",
    highlights: [
      "Inventory aggregation across all channels",
      "New fulfillment optimization engine",
      "Enhanced fraud detection with ML models",
      "Global commerce expansion to 15 new markets",
    ],
  },
];

export default function UpdateLog() {
  return (
    <SiteLayout>
      <section className="bg-gradient-to-br from-jio-navy via-jio-navy/90 to-jio-blue/20 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Platform Updates</h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Stay up to date with the latest features, improvements, and fixes in JioCommerce.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto space-y-8">
          {updates.map((update) => (
            <Card key={update.version}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-jio-navy">Version {update.version}</h2>
                    <p className="text-muted-foreground text-sm">{update.date}</p>
                  </div>
                  <Badge variant={update.type === "Major Release" ? "default" : "secondary"} className={update.type === "Major Release" ? "bg-jio-blue" : ""}>
                    {update.type}
                  </Badge>
                </div>
                <ul className="space-y-2">
                  {update.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
