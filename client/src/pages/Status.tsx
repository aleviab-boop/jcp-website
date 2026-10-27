import SiteLayout from "@/components/SiteLayout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";

const services = [
  { name: "Commerce API" },
  { name: "Storefront CDN" },
  { name: "Order Management" },
  { name: "Inventory Service" },
  { name: "Payment Processing" },
  { name: "Search & Discovery" },
  { name: "Analytics Pipeline" },
  { name: "Notification Service" },
  { name: "Authentication" },
  { name: "Webhook Delivery" },
];

export default function Status() {
  return (
    <SiteLayout>
      <section className="bg-gradient-to-br from-[#0057FF] via-[#0057FF]/90 to-[#0057FF]/20 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Clock className="w-8 h-8 text-white/80 shrink-0" />
            <h1 className="text-4xl md:text-5xl font-bold">
              Service Status Unavailable
            </h1>
          </div>
          <p className="text-xl text-white/70">
            Live monitoring is not connected to this page. Current service
            health cannot be confirmed here.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Services */}
          <Card>
            <CardHeader className="pb-2">
              <h2 className="text-xl font-bold">Platform Services</h2>
            </CardHeader>
            <CardContent>
              <div className="divide-y">
                {services.map(service => (
                  <div
                    key={service.name}
                    className="flex items-center justify-between py-3"
                  >
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="font-medium text-sm">
                        {service.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        variant="outline"
                        className="text-gray-600 border-gray-200 bg-gray-50 text-xs"
                      >
                        Not connected
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Past Incidents */}
          <div>
            <h2 className="text-xl font-bold mb-4">Past Incidents</h2>
            <div className="space-y-4">
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-2">
                    Incident history unavailable
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    No verified incident feed is connected to this page. This
                    does not indicate that no incidents have occurred.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Uptime History */}
          <Card>
            <CardContent className="p-6 text-center">
              <h2 className="text-xl font-bold mb-2">30-Day Uptime</h2>
              <p className="text-2xl font-bold text-gray-600 mb-1">
                Uptime data unavailable
              </p>
              <p className="text-muted-foreground text-sm">
                A monitoring source and measurement window are needed before
                uptime can be reported.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </SiteLayout>
  );
}
