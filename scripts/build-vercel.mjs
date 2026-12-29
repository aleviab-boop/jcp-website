// Packages the normal build (`pnpm build`) into Vercel's Build Output API v3
// layout, so Vercel serves static assets from its CDN and runs everything else
// (SSR pages, API, Editions proxy, admin) in one Node function.
//
//   .vercel/output/config.json             routes + daily cron
//   .vercel/output/static/                 dist/public without index.html
//   .vercel/output/functions/index.func/   bundled server + index.html + SSR
//
// Run with: pnpm build:vercel   (Vercel runs it as the build command)

import { build } from "esbuild";
import fs from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const out = path.join(root, ".vercel", "output");
const func = path.join(out, "functions", "index.func");

for (const required of ["public/index.html", "ssr/entry-server.js"]) {
  await fs.access(path.join(dist, required)).catch(() => {
    throw new Error(`dist/${required} is missing. Run "pnpm build" first.`);
  });
}

await fs.rm(out, { recursive: true, force: true });
await fs.mkdir(func, { recursive: true });

// 1. Static files. index.html stays out so "/" reaches the function and gets
//    server-rendered, page-specific SEO HTML like every other route.
await fs.cp(path.join(dist, "public"), path.join(out, "static"), {
  recursive: true,
  filter: src => path.relative(path.join(dist, "public"), src) !== "index.html",
});

// 2. Function code: one self-contained ESM bundle each for the server and the
//    SSR renderer, so the function needs no node_modules.
const shared = {
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node22",
  sourcemap: false,
  logLevel: "warning",
  // Some bundled CommonJS packages call require() for Node built-ins.
  banner: {
    js: [
      'import { createRequire as __createRequire } from "node:module";',
      "const require = __createRequire(import.meta.url);",
    ].join("\n"),
  },
};
await build({
  ...shared,
  entryPoints: [path.join(root, "server/vercel.ts")],
  outfile: path.join(func, "index.mjs"),
  tsconfig: path.join(root, "tsconfig.json"),
});
await fs.mkdir(path.join(func, "public"), { recursive: true });
await fs.copyFile(path.join(dist, "public/index.html"), path.join(func, "public/index.html"));
await build({
  ...shared,
  entryPoints: [path.join(dist, "ssr/entry-server.js")],
  outfile: path.join(func, "ssr/entry-server.js"),
  // The SSR build may still reference CSS/asset files; the client build owns them.
  loader: { ".css": "empty", ".png": "empty", ".jpg": "empty", ".svg": "empty", ".webp": "empty" },
});
await fs.writeFile(path.join(func, "package.json"), JSON.stringify({ type: "module" }));
await fs.writeFile(
  path.join(func, ".vc-config.json"),
  JSON.stringify(
    {
      runtime: "nodejs22.x",
      handler: "index.mjs",
      launcherType: "Nodejs",
      shouldAddHelpers: false,
      supportsResponseStreaming: true,
      maxDuration: 300,
      // Run next to the Supabase database (VERCEL_FUNCTION_REGION, default
      // syd1 = Sydney, matching Supabase ap-southeast-2).
      regions: [process.env.VERCEL_FUNCTION_REGION || "syd1"],
    },
    null,
    2
  )
);

const securityConfig = JSON.parse(
  await fs.readFile(path.join(root, "shared", "security-headers.json"), "utf8")
);

const supabaseUrl = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
const mediaBucket = process.env.SUPABASE_STORAGE_BUCKET || "media";
if (!supabaseUrl) console.warn("[build-vercel] SUPABASE_URL not set: /manus-storage links will use the function redirect");

// 3. Routing + cron. Hobby plan crons run at most once a day (timing within the hour).
await fs.writeFile(
  path.join(out, "config.json"),
  JSON.stringify(
    {
      version: 3,
      routes: [
        // Security headers for files served from the CDN (the app function
        // sets its own, see server/_core/securityHeaders.ts).
        {
          // robots.txt and sitemap.xml come from the app function, which sets its own.
          src: "^/(?!robots\\.txt$|sitemap\\.xml$)(.*\\.[A-Za-z0-9]+)$",
          headers: {
            ...securityConfig.common,
            "Cross-Origin-Embedder-Policy": "credentialless",
            "Cross-Origin-Resource-Policy": "same-origin",
            // Browsers may keep files; shared proxies may not (VAPT ZAP-017 to ZAP-019).
            "Cache-Control": "private, no-cache",
            "Content-Security-Policy": securityConfig.cspBase.join("; "),
            // Replace Vercel's default "*" so other sites can't read these
            // files with CORS (VAPT ZAP-003). Same-site pages are unaffected.
            "Access-Control-Allow-Origin": "https://jiocommerce.io",
          },
          continue: true,
        },
        {
          // Static HTML pages (e.g. the Editions 2027 frame): never cached, so a
          // browser can't revalidate an old copy and keep its old headers
          // (Vercel's 304 responses leave the security headers out).
          src: "^/(.*\\.html)$",
          headers: { "Cache-Control": "no-store" },
          continue: true,
        },
        {
          // Fingerprinted build files and fonts never change: browsers keep them a year.
          src: "^/(?:assets|fonts)/(.*)$",
          headers: {
            "Cache-Control": "private, max-age=31536000, immutable",
          },
          continue: true,
        },
        // Old "/manus-storage/<key>" links: redirect at the edge straight to the
        // Supabase public bucket (no function call). The encrypted Editions
        // 2027 keys still go to the function, which decrypts them.
        ...(supabaseUrl
          ? [
              {
                src: "^/manus-storage/(?!editions2027-[^/]*-encrypted-e1\\.bin$)(.+)$",
                status: 308,
                headers: {
                  Location: `${supabaseUrl}/storage/v1/object/public/${mediaBucket}/$1`,
                  "Cache-Control": "private, max-age=86400",
                },
              },
            ]
          : []),
        { handle: "filesystem" },
        { src: "^/(.*)$", dest: "/index" },
      ],
      // 03:30 UTC = 09:00 IST
      crons: [{ path: "/api/cron/daily", schedule: "30 3 * * *" }],
    },
    null,
    2
  )
);

const size = async dir => {
  let total = 0;
  for (const entry of await fs.readdir(dir, { withFileTypes: true, recursive: true })) {
    if (entry.isFile()) total += (await fs.stat(path.join(entry.parentPath, entry.name))).size;
  }
  return (total / 1024 / 1024).toFixed(1);
};
console.log(`[build-vercel] static ${await size(path.join(out, "static"))} MB, function ${await size(func)} MB`);
