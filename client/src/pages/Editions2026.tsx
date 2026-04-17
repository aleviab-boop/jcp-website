import { useSEO } from "@/hooks/useSEO";
import { useState } from "react";
import { Loader2 } from "lucide-react";

export default function Editions2026() {
  const [loading, setLoading] = useState(true);

  useSEO({
    title: "JCP Editions 2026 — The Playground",
    description:
      "Explore the JCP 2026 Edition Playground — an interactive experience showcasing the future of AI-native commerce across Storefront, Payments, Intelligence, Security, Build, and Engagement.",
    keywords:
      "JCP 2026, editions 2026, commerce playground, AI commerce, storefront, payments, intelligence",
  });

  return (
    <div className="relative w-full h-screen bg-black">
      {loading && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black text-white gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-[#0057FF]" />
          <p className="text-sm text-white/60">Loading Editions 2026 Playground…</p>
        </div>
      )}
      <iframe
        src="https://jiocommerce-v2.webflow.io/editions/edition-2026"
        title="JCP Editions 2026 Playground"
        className="w-full h-full border-0"
        onLoad={() => setLoading(false)}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
        allowFullScreen
      />
    </div>
  );
}
