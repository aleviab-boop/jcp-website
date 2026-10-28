/** Public editorial product content, adapted from authorized portfolio references. */
export interface ProductPageContent {
  slug: string;
  name: string;
  section: "plan" | "buy-and-make" | "move" | "sell" | "shared-capabilities";
  category: string;
  headline: string;
  description: string;
  audience: string[];
  story: { title: string; body: string };
  features: { title: string; description: string }[];
  workflow: { title: string; description: string }[];
  useCases: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  related: string[];
  visual: { label: string; title: string; steps: string[]; result: string };
}
