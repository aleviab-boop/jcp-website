import { useSEO } from "@/hooks/useSEO";

export default function Editions2027() {
  useSEO({
    title: "JioCommerce Editions 2027 | Commerce World",
    description:
      "Explore JioCommerce Editions 2027: a connected commerce world, six segments, and 36 product and solution IPs.",
    keywords: "JioCommerce, Editions 2027, Commerce World, retail platform",
  });

  return (
    <main
      aria-label="JioCommerce Editions 2027 experience"
      style={{ width: "100%", height: "100dvh", minHeight: 560, overflow: "hidden" }}
    >
      <iframe
        title="JioCommerce Editions 2027"
        src="/editions-2027/index.html"
        style={{ width: "100%", height: "100%", border: 0, display: "block" }}
      />
    </main>
  );
}
