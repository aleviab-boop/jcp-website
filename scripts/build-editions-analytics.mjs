import { build } from "esbuild";
import { loadEnv } from "vite";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const env = loadEnv("production", root, "VITE_");
// Existing environment variables take priority, matching Vite's build behavior.
const manual = (process.env.VITE_GA_MANUAL_PAGE_VIEWS ?? env.VITE_GA_MANUAL_PAGE_VIEWS) === "true";
const measurementId = process.env.VITE_GA4_MEASUREMENT_ID ?? env.VITE_GA4_MEASUREMENT_ID ?? "";
await build({
  entryPoints: [path.join(root, "client/src/editionsAnalytics.ts")],
  outfile: path.join(root, "dist/public/jcp-analytics.js"),
  bundle: true,
  format: "iife",
  platform: "browser",
  minify: true,
  define: {
    "import.meta.env.VITE_GA_MANUAL_PAGE_VIEWS": JSON.stringify(String(manual)),
    "import.meta.env.VITE_GA4_MEASUREMENT_ID": JSON.stringify(measurementId),
  },
});
