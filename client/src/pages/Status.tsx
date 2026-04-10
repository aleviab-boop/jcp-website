import SiteLayout from "@/components/SiteLayout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertCircle, Clock } from "lucide-react";

const services = [
  { name: "Commerce API", status: "operational", uptime: "99.99%" },
  { name: "Storefront CDN", status: "operational", uptime: "100%" },
  { name: "Order Management", status: "operational", uptime: "99.98%" },
  { name: "Inventory Service", status: "operational", uptime: "99.97%" },
  { name: "Payment Processing", status: "operational", uptime: "99.99%" },
  { name: "Search & Discovery", status: "operational", uptime: "99.95%" },
  { name: "Analytics Pipeline", status: "operational", uptime: "99.90%" },
  { name: "Notification Service", status: "operational", uptime: "99.99%" },
  { name: "Authentication", status: "operational", uptime: "100%" },
  { name: "Webhook Delivery", status: "operational", uptime: "99.97%" },
];

const incidents = [
  {
    date: "March 15, 2025",
    title: "Elevated API Latency",
    status: "resolved",
    description: "Elevated API response times were observed for 23 minutes due to a database connection pool exhaustion. The issue was resolved by increasing connection pool limits.",
    duration: "23 minutes",
  },
  {
    date: "February 28, 2025",
    title: "Search Service Degradation",
    status: "resolved",
    description: "Search results were returning stale data for approximately 45 minutes due to an indexing pipeline delay. The pipeline was restarted and all data was re-indexed.",
    duration: "45 minutes",
  },
];

export default function Status() {
  return (
    <SiteLayout>
      <section className="bg-gradient-to-br from-[#0057FF] via-[#0057FF]/90 to-[#0057FF]/20 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <CheckCircle2 className="w-8 h-8 text-green-400" />
            <h1 className="text-4xl md:text-5xl font-bold">All Systems Operational</h1>
          </div>
          <p className="text-xl text-white/70">
            Current status of JioCommerce platform services.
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
                {services.map((service) => (
                  <div key={service.name} className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <span className="font-medium text-sm">{service.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground">{service.uptime} uptime</span>
                      <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50 text-xs">
                        Operational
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
              {incidents.map((incident) => (
                <Card key={incident.title}>
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold">{incident.title}</h3>
                        <p className="text-xs text-muted-foreground">{incident.date} · Duration: {incident.duration}</p>
                      </div>
                      <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50 text-xs">
                        Resolved
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{incident.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Uptime History */}
          <Card>
            <CardContent className="p-6 text-center">
              <h2 className="text-xl font-bold mb-2">30-Day Uptime</h2>
              <p className="text-5xl font-bold text-green-500 mb-1">99.97%</p>
              <p className="text-muted-foreground text-sm">Average across all services</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </SiteLayout>
  );
}
