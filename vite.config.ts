import { jsxLocPlugin } from "@builder.io/vite-plugin-jsx-loc";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin, type ViteDevServer } from "vite";
import { vitePluginManusRuntime } from "vite-plugin-manus-runtime";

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

// =============================================================================
// Fix Admin-Editor Cross-Chunk Imports — Rollup Plugin
// Runs inside generateBundle hook to fix cross-chunk static imports of admin-editor
// before Vite writes files to disk. This is more reliable than a post-build script.
// =============================================================================

/**
 * Extract a function/variable definition from admin-editor code.
 * Special case: for the preload helper (te), extracts the entire block
 * including gL, hL, Hv dependencies.
 */
function extractDefinitionFromCode(code: string, varName: string): string | null {
  // Special case: preload helper — extract the entire gL+hL+Hv+te block
  const preloadBlockStart = code.indexOf('const gL=');
  if (preloadBlockStart >= 0) {
    const teInBlock = code.indexOf(`${varName}=function(`, preloadBlockStart);
    if (teInBlock >= 0 && teInBlock < preloadBlockStart + 2000) {
      let depth = 0;
      let i = teInBlock + varName.length + 1;
      while (i < code.length) {
        if (code[i] === '{') depth++;
        else if (code[i] === '}') {
          depth--;
          if (depth === 0) {
            return code.slice(preloadBlockStart, i + 1);
          }
        }
        i++;
      }
    }
  }

  // Try: function varName(...) { ... }
  const funcIdx = code.indexOf(`function ${varName}(`);
  if (funcIdx >= 0) {
    let depth = 0;
    let i = funcIdx;
    while (i < code.length) {
      if (code[i] === '{') depth++;
      else if (code[i] === '}') {
        depth--;
        if (depth === 0) return code.slice(funcIdx, i + 1);
      }
      i++;
    }
  }

  // Try: varName=function(...) { ... }
  const assignIdx = code.indexOf(`${varName}=function(`);
  if (assignIdx >= 0) {
    let depth = 0;
    let i = assignIdx + varName.length + 1;
    while (i < code.length) {
      if (code[i] === '{') depth++;
      else if (code[i] === '}') {
        depth--;
        if (depth === 0) return `const ${varName}=${code.slice(assignIdx + varName.length + 1, i + 1)}`;
      }
      i++;
    }
  }

  // Try: const/var/let varName = simple expression;
  const varMatch = code.match(new RegExp(`(?:const|var|let) ${varName}=([^;\\n]+)[;\\n]`));
  if (varMatch) {
    return `const ${varName}=${varMatch[1]}`;
  }

  return null;
}

function fixAdminEditorImportsPlugin(): Plugin {
  return {
    name: 'fix-admin-editor-imports',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      // Find the admin-editor chunk
      let adminChunkName: string | null = null;
      let adminCode: string | null = null;
      
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (chunk.type === 'chunk' && fileName.startsWith('assets/admin-editor-')) {
          adminChunkName = fileName;
          adminCode = chunk.code;
          break;
        }
      }

      if (!adminChunkName || !adminCode) {
        console.log('[fix-admin-editor] No admin-editor chunk found, skipping.');
        return;
      }

      const adminBaseName = path.basename(adminChunkName, '.js');
      console.log(`[fix-admin-editor] Found: ${adminChunkName}`);

      // Parse admin-editor's export statement
      const adminExportMatch = adminCode.match(/export\{([^}]+)\}/);
      if (!adminExportMatch) {
        console.log('[fix-admin-editor] No export statement found, skipping.');
        return;
      }

      const adminExports: Record<string, string> = {};
      adminExportMatch[1].split(',').forEach(part => {
        const trimmed = part.trim();
        const asIdx = trimmed.indexOf(' as ');
        if (asIdx >= 0) {
          adminExports[trimmed.slice(asIdx + 4)] = trimmed.slice(0, asIdx);
        } else {
          adminExports[trimmed] = trimmed;
        }
      });

      let fixedCount = 0;

      // Process all other chunks
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (chunk.type !== 'chunk') continue;
        if (fileName === adminChunkName) continue;

        const importPattern = new RegExp(`import\\{([^}]+)\\}from"\\./${adminBaseName}\\.js"`);
        const importMatch = chunk.code.match(importPattern);
        if (!importMatch) continue;

        const importedSymbols = importMatch[1];
        console.log(`[fix-admin-editor] Fixing ${fileName}: imports ${importedSymbols}`);

        // Parse symbol map
        const symbolMap: Array<{exported: string; local: string}> = [];
        importedSymbols.split(',').forEach(part => {
          const trimmed = part.trim();
          const asIdx = trimmed.indexOf(' as ');
          if (asIdx >= 0) {
            symbolMap.push({ exported: trimmed.slice(0, asIdx), local: trimmed.slice(asIdx + 4) });
          } else {
            symbolMap.push({ exported: trimmed, local: trimmed });
          }
        });

        let inlineCode = '';
        let allFound = true;

        // These admin-editor exports are DANGEROUS to inline because they have
        // side effects, need displayName, or are complex components.
        // We provide safe stubs instead.
        const STUB_EXPORTS: Record<string, (localName: string) => string> = {
          // N3 = mermaid Prism language registrar. Refractor calls register(fn)
          // which checks fn.displayName. Without it, throws "Expected function for syntax".
          // Stub: a no-op function with displayName so refractor skips registration.
          'N3': (l) => `function ${l}(e){}${l}.displayName="mermaid";`,
          // HM = Streamdown component - only needed in admin pages
          'HM': (l) => `var ${l}=function(){return null};`,
          // qve = React markdown preview module - only needed in admin pages  
          'qve': (l) => `var ${l}=Object.freeze({__proto__:null,default:function(){return null}});`,
        };

        for (const { exported, local } of symbolMap) {
          const adminVarName = adminExports[exported];
          if (!adminVarName) {
            console.log(`[fix-admin-editor]   ⚠️ Export '${exported}' not found`);
            allFound = false;
            break;
          }

          // Check if this export needs a stub instead of inlining
          if (STUB_EXPORTS[adminVarName]) {
            const stubCode = STUB_EXPORTS[adminVarName](local);
            inlineCode += stubCode + '\n';
            console.log(`[fix-admin-editor]   ✅ Stubbed '${adminVarName}' as '${local}' (${stubCode.length} chars)`);
            continue;
          }

          let funcCode = extractDefinitionFromCode(adminCode, adminVarName);
          if (!funcCode) {
            console.log(`[fix-admin-editor]   ⚠️ Could not extract '${adminVarName}'`);
            allFound = false;
            break;
          }

          // Rename the admin var to the local name used in this chunk
          if (adminVarName !== local) {
            funcCode = funcCode.replace(
              new RegExp(`\\b${adminVarName}=function\\(`),
              `${local}=function(`
            );
            funcCode = funcCode.replace(
              new RegExp(`^const ${adminVarName}=`),
              `const ${local}=`
            );
            funcCode = funcCode.replace(
              new RegExp(`^function ${adminVarName}\\(`),
              `function ${local}(`
            );
          }

          inlineCode += funcCode + '\n';
          console.log(`[fix-admin-editor]   ✅ Inlined '${adminVarName}' as '${local}' (${funcCode.length} chars)`);
        }

        if (!allFound) {
          console.log(`[fix-admin-editor]   ⚠️ Skipping ${fileName}`);
          continue;
        }

        // Remove the admin-editor import
        let newCode = chunk.code.replace(importPattern, '');

        // Add inlined code after the last static import
        const lastImportMatches = Array.from(newCode.matchAll(/^import\{[^}]+\}from"[^"]+\.js";/gm));
        if (lastImportMatches.length > 0) {
          const lastImport = lastImportMatches[lastImportMatches.length - 1];
          const lastImportEnd = lastImport.index! + lastImport[0].length;
          newCode = newCode.slice(0, lastImportEnd) + '\n' + inlineCode + newCode.slice(lastImportEnd);
        } else {
          newCode = inlineCode + newCode;
        }

        chunk.code = newCode;
        fixedCount++;
        console.log(`[fix-admin-editor]   ✅ Fixed ${fileName}`);
      }

      console.log(`[fix-admin-editor] ✅ Complete! Fixed ${fixedCount} chunk(s).`);
    }
  };
}

const plugins = [react(), tailwindcss(), jsxLocPlugin(), vitePluginManusRuntime(), vitePluginManusDebugCollector(), fixAdminEditorImportsPlugin()];

export default defineConfig({
  plugins,
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  envDir: path.resolve(import.meta.dirname),
  root: path.resolve(import.meta.dirname, "client"),
  publicDir: path.resolve(import.meta.dirname, "client", "public"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    // Increase warning threshold — we now use code splitting so individual chunks are smaller
    chunkSizeWarningLimit: 600,
    // Disable automatic modulepreload injection — prevents the 11MB admin-editor chunk
    // (which contains mermaid/shiki/streamdown) from being preloaded on every page.
    // Lazy chunks still load on demand; we just don't eagerly preload all of them.
    modulePreload: false,
    // Bundle all CSS into a single file so admin-editor.css is NOT in __vite__mapDeps.
    // Without this, Vite places __vite__preloadHelper inside the 11MB admin-editor JS chunk
    // because admin-editor.css is the only CSS in mapDeps, forcing a static import of the
    // entire 11MB chunk on every page load.
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // React core — always needed (includes scheduler to prevent circular dependency)
          // Without scheduler here, react-core imports scheduler from vendor,
          // but vendor imports React from react-core → circular dep → vendor executes
          // before React is initialized → next-themes calls React.createContext on undefined → crash
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/') || id.includes('node_modules/scheduler/')) {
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
          // Heavy admin-only: markdown editor + mermaid + syntax highlighters + streamdown
          // streamdown statically imports mermaid and shiki, so it must live in this chunk
          // to prevent these heavy libs from being modulepreloaded on every page
          if (
            id.includes('@uiw/react-md-editor') ||
            id.includes('@uiw/react-markdown-preview') ||
            id.includes('mermaid') ||
            id.includes('cytoscape') ||
            id.includes('@codemirror') ||
            id.includes('shiki') ||
            id.includes('highlight.js') ||
            id.includes('streamdown') ||
            id.includes('katex') ||
            id.includes('rehype-katex') ||
            id.includes('remark-math') ||
            id.includes('react-markdown') ||
            id.includes('rehype-raw') ||
            id.includes('rehype-harden') ||
            id.includes('remark-gfm') ||
            id.includes('marked')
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
