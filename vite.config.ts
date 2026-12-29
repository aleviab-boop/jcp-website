import { jsxLocPlugin } from "@builder.io/vite-plugin-jsx-loc";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin, type ViteDevServer } from "vite";

// =============================================================================
// Manus Debug Collector - Vite Plugin
// Writes browser logs directly to files, trimmed when exceeding size limit
// =============================================================================

const PROJECT_ROOT = import.meta.dirname;
const LOG_DIR = path.join(PROJECT_ROOT, ".manus-logs");
const MAX_LOG_SIZE_BYTES = 1 * 1024 * 1024; // 1MB per log file
const TRIM_TARGET_BYTES = Math.floor(MAX_LOG_SIZE_BYTES * 0.6); // Trim to 60% to avoid constant re-trimming

type LogSource = "browserConsole" | "networkRequests" | "sessionReplay";

function ensureLogDir() {
  if (!fs.existsSync(LOG_DIR)) {
    fs.mkdirSync(LOG_DIR, { recursive: true });
  }
}

function trimLogFile(logPath: string, maxSize: number) {
  try {
    if (!fs.existsSync(logPath) || fs.statSync(logPath).size <= maxSize) {
      return;
    }

    const lines = fs.readFileSync(logPath, "utf-8").split("\n");
    const keptLines: string[] = [];
    let keptBytes = 0;

    // Keep newest lines (from end) that fit within 60% of maxSize
    const targetSize = TRIM_TARGET_BYTES;
    for (let i = lines.length - 1; i >= 0; i--) {
      const lineBytes = Buffer.byteLength(`${lines[i]}\n`, "utf-8");
      if (keptBytes + lineBytes > targetSize) break;
      keptLines.unshift(lines[i]);
      keptBytes += lineBytes;
    }

    fs.writeFileSync(logPath, keptLines.join("\n"), "utf-8");
  } catch {
    /* ignore trim errors */
  }
}

function writeToLogFile(source: LogSource, entries: unknown[]) {
  if (entries.length === 0) return;

  ensureLogDir();
  const logPath = path.join(LOG_DIR, `${source}.log`);

  // Format entries with timestamps
  const lines = entries.map((entry) => {
    const ts = new Date().toISOString();
    return `[${ts}] ${JSON.stringify(entry)}`;
  });

  // Append to log file
  fs.appendFileSync(logPath, `${lines.join("\n")}\n`, "utf-8");

  // Trim if exceeds max size
  trimLogFile(logPath, MAX_LOG_SIZE_BYTES);
}

/**
 * Vite plugin to collect browser debug logs
 * - POST /__manus__/logs: Browser sends logs, written directly to files
 * - Files: browserConsole.log, networkRequests.log, sessionReplay.log
 * - Auto-trimmed when exceeding 1MB (keeps newest entries)
 */
function vitePluginManusDebugCollector(): Plugin {
  return {
    name: "manus-debug-collector",

    transformIndexHtml(html) {
      if (process.env.NODE_ENV === "production") {
        return html;
      }
      return {
        html,
        tags: [
          {
            tag: "script",
            attrs: {
              src: "/__manus__/debug-collector.js",
              defer: true,
            },
            injectTo: "head",
          },
        ],
      };
    },

    configureServer(server: ViteDevServer) {
      // POST /__manus__/logs: Browser sends logs (written directly to files)
      server.middlewares.use("/__manus__/logs", (req, res, next) => {
        if (req.method !== "POST") {
          return next();
        }

        const handlePayload = (payload: any) => {
          // Write logs directly to files
          if (payload.consoleLogs?.length > 0) {
            writeToLogFile("browserConsole", payload.consoleLogs);
          }
          if (payload.networkRequests?.length > 0) {
            writeToLogFile("networkRequests", payload.networkRequests);
          }
          if (payload.sessionEvents?.length > 0) {
            writeToLogFile("sessionReplay", payload.sessionEvents);
          }

          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ success: true }));
        };

        const reqBody = (req as { body?: unknown }).body;
        if (reqBody && typeof reqBody === "object") {
          try {
            handlePayload(reqBody);
          } catch (e) {
            res.writeHead(400, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ success: false, error: String(e) }));
          }
          return;
        }

        let body = "";
        req.on("data", (chunk) => {
          body += chunk.toString();
        });

        req.on("end", () => {
          try {
            const payload = JSON.parse(body);
            handlePayload(payload);
          } catch (e) {
            res.writeHead(400, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ success: false, error: String(e) }));
          }
        });
      });
    },
  };
}

/**
 * Rollup plugin: eliminate all static imports of admin-editor from core chunks.
 *
 * The problem: Rollup places the `getDefaultExportFromCjs` helper (a tiny ~100-byte
 * pure function) inside admin-editor because it first encounters it there. Every
 * other chunk that needs this helper then gets a static import of the 11 MB
 * admin-editor chunk, which loads it on every page and causes circular dependency
 * issues at runtime.
 *
 * The fix: after Rollup finishes bundling (generateBundle hook), scan every chunk
 * for static imports of admin-editor. For each such import:
 *   - Extract the exported values from admin-editor that this chunk needs
 *   - If the value is the `getDefaultExportFromCjs` helper (a pure function),
 *     inline it directly into the chunk
 *   - Remove the import statement
 * This makes admin-editor truly lazy — only loaded when admin pages are visited.
 */
function fixAdminEditorImportsPlugin(): Plugin {
  return {
    name: 'fix-admin-editor-imports',
    apply: 'build',
    generateBundle(_opts, bundle) {
      // Step 1: find the admin-editor chunk filename (just the basename, e.g. admin-editor-Cc7f7Sqt.js)
      // Bundle keys are like "assets/admin-editor-Cc7f7Sqt.js"
      let adminBaseName: string | null = null;
      let adminCode = '';

      for (const [key, chunk] of Object.entries(bundle)) {
        if (chunk.type !== 'chunk') continue;
        const base = key.split('/').pop() || key;
        if (!base.startsWith('admin-editor')) continue;
        adminBaseName = base;
        adminCode = chunk.code;
        break;
      }

      if (!adminBaseName) {
        console.log('[fix-admin-editor] No admin-editor chunk found, skipping');
        return;
      }

      console.log(`[fix-admin-editor] Found admin-editor chunk: ${adminBaseName}`);

      // Step 2: extract the getDefaultExportFromCjs function (export 'g') from admin-editor
      // It's a tiny pure function: function ND(t){return t&&t.__esModule...}
      // We find it by looking for the pattern in the exports
      const exportMatch = adminCode.match(/export\{([^}]+)\}/);
      const exportedVars: Record<string, string> = {}; // exportName -> localName
      if (exportMatch) {
        for (const pair of exportMatch[1].split(',')) {
          const parts = pair.trim().split(' as ');
          const localName = parts[0].trim();
          const exportName = (parts[1] || parts[0]).trim();
          exportedVars[exportName] = localName;
        }
      }

      // Build inlineable definitions for each exported name.
      // We only inline getDefaultExportFromCjs (a pure CJS interop helper).
      // Everything else gets a no-op stub — these are either UI components
      // (Streamdown, markdown preview) that are only needed on admin pages,
      // or helpers (preload helper) that are optimization-only.
      const inlineDefs: Record<string, string> = {};
      for (const [exportName, localName] of Object.entries(exportedVars)) {
        // getDefaultExportFromCjs: function NAME(t){return t&&t.__esModule...}
        // This is needed for CJS interop and must be inlined correctly.
        const getDefaultMatch = adminCode.match(
          new RegExp(`function ${localName}\\(\\w+\\)\\{return \\w+&&\\w+\\.__esModule&&Object\\.prototype\\.hasOwnProperty\\.call\\(\\w+,"default"\\)\\?\\w+\\.default:\\w+\\}`)
        );
        if (getDefaultMatch) {
          inlineDefs[exportName] = getDefaultMatch[0];
          console.log(`[fix-admin-editor] Will inline: ${exportName} = ${localName} (getDefaultExportFromCjs)`);
        } else {
          console.log(`[fix-admin-editor] Will stub: ${exportName} = ${localName}`);
        }
      }

      // Step 3: replace static imports of admin-editor in all other chunks
      // Import pattern in code: import{X as Y}from"./admin-editor-HASH.js";
      const importPattern = new RegExp(
        `import\\{([^}]+)\\}from"\\./${adminBaseName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}";`,
        'g'
      );

      let fixedCount = 0;
      for (const [key, chunk] of Object.entries(bundle)) {
        if (chunk.type !== 'chunk') continue;
        const base = key.split('/').pop() || key;
        if (base === adminBaseName) continue;

        const original = chunk.code;
        const fixed = original.replace(importPattern, (_match: string, imports: string) => {
          const parts = imports.split(',').map((s: string) => s.trim());
          const replacements: string[] = [];
          for (const part of parts) {
            const [expName, alias] = part.split(' as ').map((s: string) => s.trim());
            const localAlias = alias || expName;
            const def = inlineDefs[expName];
            if (def) {
              // Inline getDefaultExportFromCjs with the correct alias name
              // The function is: function ORIGNAME(t){return t&&t.__esModule...}
              // Replace the function name with localAlias
              const origLocalName = exportedVars[expName];
              const renamed = origLocalName && origLocalName !== localAlias
                ? def.replace(`function ${origLocalName}(`, `function ${localAlias}(`)
                : def;
              replacements.push(renamed);
            } else {
              // Stub: simple no-op function declaration
              // For the preload helper (_), use a stub that returns a resolved promise
              // so dynamic imports still work (just without preloading)
              if (expName === '_') {
                // Must call e() (the import function) so dynamic imports resolve to the actual module.
                // The real __vite__preload(importFn, deps) preloads deps then calls importFn().
                // Our stub skips preloading but MUST call importFn to avoid undefined module.
                replacements.push(`function ${localAlias}(e,n){return e()}`);
              } else {
                replacements.push(`function ${localAlias}(){}`);
              }
            }
          }
          // Join with semicolons, ensuring valid JS
          return replacements.join(';') + ';';
        });

        if (fixed !== original) {
          chunk.code = fixed;
          fixedCount++;
          console.log(`[fix-admin-editor] Fixed ${base}`);
        }
      }

      console.log(`[fix-admin-editor] Done. Fixed ${fixedCount} chunks.`);
    },
  };
}

// The Manus runtime plugin used to inline its editor runtime into every page;
// it does nothing on Vercel and ZAP flagged the inlined code (VAPT ZAP-005).
const plugins = [react(), tailwindcss(), jsxLocPlugin(), vitePluginManusDebugCollector()];

export default defineConfig({
  plugins,
  resolve: {
    alias: [
      { find: "@", replacement: path.resolve(import.meta.dirname, "client", "src") },
      { find: "@shared", replacement: path.resolve(import.meta.dirname, "shared") },
      { find: "@assets", replacement: path.resolve(import.meta.dirname, "attached_assets") },
      // Lottie's light player: no After Effects expressions, so no eval() in the
      // bundle and nothing for the Content-Security-Policy to block (VAPT ZAP-010).
      { find: /^lottie-web$/, replacement: "lottie-web/build/player/lottie_light" },
    ],
  },
  envDir: path.resolve(import.meta.dirname),
  // Library license banners are collected in /third-party-notices.txt instead
  // of being left in the minified bundles (VAPT ZAP-014).
  esbuild: { legalComments: "none" },
  root: path.resolve(import.meta.dirname, "client"),
  publicDir: path.resolve(import.meta.dirname, "client", "public"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    // Increase warning threshold — we now use code splitting so individual chunks are smaller
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        onlyExplicitManualChunks: true,
        manualChunks(id) {
          // Only edition-specific source enters this server-protected chunk.
          if (/\/src\/(components\/editions2027\/.*|content\/editions2027|pages\/Editions2027)\.(tsx?|jsx?)$/.test(id)) {
            return 'editions2027';
          }
          // React core — always needed. Include scheduler here to break the
          // circular dependency: react-dom needs scheduler (in vendor), vendor
          // needs React (from react-core) → circular. Putting scheduler in
          // react-core ensures react-core has zero imports from vendor.
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/scheduler/')
          ) {
            return 'react-core';
          }
          // tRPC + tanstack-query — needed on every page
          if (id.includes('@trpc') || id.includes('@tanstack/react-query')) {
            return 'trpc-query';
          }
          // shadcn/radix UI components
          if (id.includes('@radix-ui') || id.includes('class-variance-authority') || id.includes('clsx') || id.includes('tailwind-merge')) {
            return 'ui-components';
          }
          // Heavy admin-only: markdown editor + mermaid + syntax highlighters
          // Public pages render Markdown with components/SimpleMarkdown.tsx, so
          // nothing outside the admin area needs this chunk.
          if (
            id.includes('@uiw/react-md-editor') ||
            id.includes('@uiw/react-markdown-preview') ||
            id.includes('mermaid') ||
            id.includes('cytoscape') ||
            id.includes('@codemirror') ||
            id.includes('shiki') ||
            id.includes('highlight.js') ||
            id.includes('react-syntax-highlighter') ||
            id.includes('refractor') ||
            id.includes('prismjs') ||
            id.includes('micromark') ||
            id.includes('mdast') ||
            id.includes('hast') ||
            id.includes('rehype') ||
            id.includes('remark')
          ) {
            return 'admin-editor';
          }
          // Lucide icons
          if (id.includes('lucide-react')) {
            return 'icons';
          }
          // Framer motion
          if (id.includes('framer-motion')) {
            return 'animation';
          }
          // Other large vendor libs
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },
      },
    },
  },
  server: {
    host: true,
    allowedHosts: [
      ".manuspre.computer",
      ".manus.computer",
      ".manus-asia.computer",
      ".manuscomputer.ai",
      ".manusvm.computer",
      "localhost",
      "127.0.0.1",
    ],
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
