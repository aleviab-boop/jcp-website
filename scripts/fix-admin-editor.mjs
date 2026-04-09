#!/usr/bin/env node
/**
 * Post-build script: eliminate static imports of admin-editor from core chunks.
 *
 * Run AFTER `vite build`. Modifies the dist/public/assets directory in-place.
 *
 * Problem: Rollup places getDefaultExportFromCjs (a tiny pure helper) inside
 * admin-editor because it first encounters it there. Every chunk that needs
 * this helper gets a static import of the 11 MB admin-editor chunk, which:
 *   1. Forces 11 MB to load on every page visit
 *   2. Creates circular dependencies that crash React at startup
 *
 * Fix: For each chunk that statically imports admin-editor:
 *   - Replace the import with inline definitions of the needed helpers
 *   - getDefaultExportFromCjs → inline the actual function (pure, safe)
 *   - __vite__preloadHelper → stub returning Promise.resolve() (optimization only)
 *   - UI components (Streamdown etc.) → null stub (only needed on admin pages)
 */

import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join, basename } from 'path';

const assetsDir = new URL('../dist/public/assets', import.meta.url).pathname;

// Step 1: Find the admin-editor chunk
const allFiles = readdirSync(assetsDir).filter(f => f.endsWith('.js'));
const adminFile = allFiles.find(f => f.startsWith('admin-editor'));

if (!adminFile) {
  console.log('[fix-admin-editor] No admin-editor chunk found, skipping');
  process.exit(0);
}

console.log(`[fix-admin-editor] Found: ${adminFile}`);
const adminCode = readFileSync(join(assetsDir, adminFile), 'utf-8');

// Step 2: Parse the export statement to get exportName -> localName mapping
const exportMatch = adminCode.match(/export\{([^}]+)\}/);
if (!exportMatch) {
  console.log('[fix-admin-editor] No export statement found in admin-editor, skipping');
  process.exit(0);
}

const exportedVars = {}; // exportName -> localName
for (const pair of exportMatch[1].split(',')) {
  const parts = pair.trim().split(' as ');
  const localName = parts[0].trim();
  const exportName = (parts[1] || parts[0]).trim();
  exportedVars[exportName] = localName;
}

console.log('[fix-admin-editor] Admin-editor exports:', Object.keys(exportedVars).join(', '));

// Step 3: Build inline definitions for each export
const inlineDefs = {}; // exportName -> JS code string to replace the import

for (const [exportName, localName] of Object.entries(exportedVars)) {
  // getDefaultExportFromCjs: function NAME(t){return t&&t.__esModule&&...?t.default:t}
  // This is a pure CJS interop helper — safe to inline
  const getDefaultPattern = new RegExp(
    `function ${localName}\\(\\w+\\)\\{return \\w+&&\\w+\\.__esModule&&Object\\.prototype\\.hasOwnProperty\\.call\\(\\w+,"default"\\)\\?\\w+\\.default:\\w+\\}`
  );
  const getDefaultMatch = adminCode.match(getDefaultPattern);
  if (getDefaultMatch) {
    inlineDefs[exportName] = getDefaultMatch[0]; // full function declaration
    console.log(`[fix-admin-editor] Will inline: ${exportName} (getDefaultExportFromCjs)`);
    continue;
  }

  // Everything else: stub
  // _ = __vite__preloadHelper: stub with Promise.resolve() so dynamic imports still work
  if (exportName === '_') {
    inlineDefs[exportName] = null; // signal to use preload stub
    console.log(`[fix-admin-editor] Will stub (preload): ${exportName}`);
  } else {
    inlineDefs[exportName] = null; // signal to use no-op stub
    console.log(`[fix-admin-editor] Will stub (no-op): ${exportName}`);
  }
}

// Step 4: Fix each chunk that imports from admin-editor
const adminFileEscaped = adminFile.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Pattern for named imports: import{g}from"./admin-editor-xxx.js";
const importPattern = new RegExp(
  `import\\{([^}]+)\\}from"\\./${adminFileEscaped}";`,
  'g'
);

// Pattern for side-effect imports: import"./admin-editor-xxx.js";
const sideEffectPattern = new RegExp(
  `import"\./${adminFileEscaped}";`,
  'g'
);

let fixedCount = 0;

for (const fileName of allFiles) {
  if (fileName === adminFile) continue;

  const filePath = join(assetsDir, fileName);
  const original = readFileSync(filePath, 'utf-8');

  if (!original.includes(adminFile)) continue; // fast skip

  // First remove side-effect imports (no named bindings needed)
  let fixed = original.replace(sideEffectPattern, () => {
    console.log(`[fix-admin-editor] Removed side-effect import in: ${fileName}`);
    return ''; // just remove it
  });

  fixed = fixed.replace(importPattern, (_match, imports) => {
    const parts = imports.split(',').map(s => s.trim());
    const replacements = [];

    for (const part of parts) {
      const segments = part.split(' as ').map(s => s.trim());
      const expName = segments[0];
      const localAlias = segments[1] || segments[0];
      const def = inlineDefs[expName];
      const origLocalName = exportedVars[expName];

      if (def !== undefined && def !== null) {
        // Inline the actual function, renaming to localAlias
        const renamed = origLocalName && origLocalName !== localAlias
          ? def.replace(`function ${origLocalName}(`, `function ${localAlias}(`)
          : def;
        replacements.push(renamed);
      } else if (expName === '_') {
        // Preload helper stub: must call e() (the import function) and return its promise.
        // The real __vite__preload signature is (importFn, deps) — it preloads deps then
        // calls importFn(). Our stub skips preloading but MUST still call importFn so
        // the dynamic import resolves to the actual module instead of undefined.
        replacements.push(`function ${localAlias}(e,n){return e()}`);
      } else {
        // No-op stub
        replacements.push(`function ${localAlias}(){}`);
      }
    }

    return replacements.join(';') + ';';
  });

  if (fixed !== original) {
    writeFileSync(filePath, fixed, 'utf-8');
    fixedCount++;
    console.log(`[fix-admin-editor] Fixed: ${fileName}`);
  }
}

console.log(`[fix-admin-editor] Done. Fixed ${fixedCount} chunks.`);
