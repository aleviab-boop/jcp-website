// Writes dist/public/third-party-notices.txt: the license notices of the
// production dependencies. Library license banners are stripped from the
// minified bundles (vite.config.ts, esbuild legalComments: "none"; VAPT
// ZAP-014), so this file is where those notices are kept.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "dist", "public", "third-party-notices.txt");

function listLicenses() {
  // Run the same pnpm that runs this build (local corepack or Vercel).
  const pnpm = process.env.npm_execpath;
  const [command, args] = pnpm && /\.c?js$/.test(pnpm)
    ? [process.execPath, [pnpm, "licenses", "list", "--prod", "--json"]]
    : ["pnpm", ["licenses", "list", "--prod", "--json"]];
  return JSON.parse(execFileSync(command, args, { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }));
}

function licenseText(dir) {
  try {
    const file = fs.readdirSync(dir).find(name => /^(licen[cs]e|copying|notice)(\..*)?$/i.test(name));
    return file ? fs.readFileSync(path.join(dir, file), "utf8").trim() : "";
  } catch {
    return "";
  }
}

let body;
try {
  const byLicense = listLicenses();
  const entries = Object.values(byLicense)
    .flat()
    .sort((a, b) => a.name.localeCompare(b.name));
  body = entries
    .map(pkg => {
      const text = licenseText(pkg.paths?.[0] ?? "");
      return [`${pkg.name}@${pkg.versions.join(", ")} (${pkg.license})`, pkg.homepage || "", text]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n\n" + "-".repeat(72) + "\n\n");
  console.log(`[build-notices] ${entries.length} packages`);
} catch (error) {
  console.warn(`[build-notices] Could not list licenses: ${error.message}`);
  body = "License notices for the open-source packages used by this site are available on request.";
}

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, `Third-party software notices for jiocommerce.io\n\n${body}\n`);
