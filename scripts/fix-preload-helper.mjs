/**
 * Post-build script: Fix all cross-chunk static imports of admin-editor.
 *
 * Problem: Rollup places shared helpers in the 11MB admin-editor chunk.
 * Multiple eagerly-loaded chunks statically import admin-editor just to get
 * these tiny helpers, forcing 11MB download on every page load.
 *
 * Fix: For each chunk that statically imports admin-editor, inline the needed
 * functions directly into that chunk. This eliminates all static imports of
 * admin-editor from eagerly-loaded chunks.
 *
 * Special handling for the preload helper (te): it depends on gL, hL, Hv
 * which must all be inlined together as a single block.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(__dirname, '../dist/public/assets');

const files = fs.readdirSync(assetsDir);
const adminFile = files.find(f => f.startsWith('admin-editor-') && f.endsWith('.js'));

if (!adminFile) {
  console.log('Could not find admin-editor chunk. Skipping fix.');
  process.exit(0);
}

const adminBaseName = adminFile.replace('.js', '');
const adminSizeMB = (fs.statSync(path.join(assetsDir, adminFile)).size / 1024 / 1024).toFixed(1);
console.log(`Admin editor chunk: ${adminFile} (${adminSizeMB}MB)`);

const adminCode = fs.readFileSync(path.join(assetsDir, adminFile), 'utf-8');

// Parse admin-editor's export statement to build a map: exportedName → localVarName
const adminExportMatch = adminCode.match(/export\{([^}]+)\}/);
if (!adminExportMatch) {
  console.log('Could not find export statement in admin-editor. Skipping fix.');
  process.exit(0);
}
const adminExports = {}; // exportedName → localVarName
adminExportMatch[1].split(',').forEach(part => {
  const trimmed = part.trim();
  const asIdx = trimmed.indexOf(' as ');
  if (asIdx >= 0) {
    adminExports[trimmed.slice(asIdx + 4)] = trimmed.slice(0, asIdx);
  } else {
    adminExports[trimmed] = trimmed;
  }
});
console.log('Admin-editor exports:', adminExports);

/**
 * Extract a function/variable definition from admin-editor code.
 * Returns the code string or null if not found.
 * 
 * Special case: for the preload helper (te), extracts the entire block
 * including gL, hL, Hv dependencies.
 */
function extractDefinition(code, varName) {
  // Special case: preload helper (te) - extract the entire gL+hL+Hv+te block
  // This block starts with "const gL=" and ends after the te function
  const preloadBlockStart = code.indexOf('const gL=');
  if (preloadBlockStart >= 0) {
    // Check if varName (te) is defined in this block
    const teInBlock = code.indexOf(`${varName}=function(`, preloadBlockStart);
    if (teInBlock >= 0 && teInBlock < preloadBlockStart + 2000) {
      // Find the end of te function
      let depth = 0;
      let i = teInBlock + varName.length + 1; // skip "te="
      while (i < code.length) {
        if (code[i] === '{') depth++;
        else if (code[i] === '}') {
          depth--;
          if (depth === 0) {
            const fullBlock = code.slice(preloadBlockStart, i + 1);
            return fullBlock;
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

let fixedCount = 0;

// Process all JS files in assets dir
for (const file of files) {
  if (!file.endsWith('.js')) continue;
  if (file === adminFile) continue;

  const filePath = path.join(assetsDir, file);
  let code = fs.readFileSync(filePath, 'utf-8');

  // Check if this file statically imports from admin-editor
  const importPattern = new RegExp(`import\\{([^}]+)\\}from"\\./${adminBaseName}\\.js"`);
  const importMatch = code.match(importPattern);
  if (!importMatch) continue;

  const importedSymbols = importMatch[1];
  console.log(`\n--- Fixing ${file} ---`);
  console.log(`  Imports from admin-editor: ${importedSymbols}`);

  // Parse: "g as la,m as _$" → [{exported: 'g', local: 'la'}, ...]
  const symbolMap = [];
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

  for (const { exported, local } of symbolMap) {
    const adminVarName = adminExports[exported];
    if (!adminVarName) {
      console.log(`  ⚠️  Could not find export '${exported}' in admin-editor exports`);
      allFound = false;
      break;
    }

    let funcCode = extractDefinition(adminCode, adminVarName);
    if (!funcCode) {
      console.log(`  ⚠️  Could not extract '${adminVarName}' from admin-editor`);
      allFound = false;
      break;
    }

    // Rename the admin var name to the local name used in this chunk
    // But only rename the exported variable, not internal dependencies
    if (adminVarName !== local) {
      // For the preload helper block (gL+hL+Hv+te), rename te→local at the end
      // The block ends with the te function, so we rename te to local
      funcCode = funcCode.replace(
        new RegExp(`\\b${adminVarName}=function\\(`),
        `${local}=function(`
      );
      // Also handle "const adminVarName=" at start if it's a simple assignment
      funcCode = funcCode.replace(
        new RegExp(`^const ${adminVarName}=`),
        `const ${local}=`
      );
      // Handle "function adminVarName(" at start
      funcCode = funcCode.replace(
        new RegExp(`^function ${adminVarName}\\(`),
        `function ${local}(`
      );
    }

    inlineCode += funcCode + '\n';
    console.log(`  ✅ Extracted '${adminVarName}' as '${local}' (${funcCode.length} chars)`);
  }

  if (!allFound) {
    console.log(`  ⚠️  Skipping ${file} - could not extract all needed functions`);
    continue;
  }

  // Remove the admin-editor import from this file
  code = code.replace(importPattern, '');

  // Add the inlined code right after the last static import
  const lastImportMatch = [...code.matchAll(/^import\{[^}]+\}from"[^"]+\.js";/gm)];
  if (lastImportMatch.length > 0) {
    const lastImport = lastImportMatch[lastImportMatch.length - 1];
    const lastImportEnd = lastImport.index + lastImport[0].length;
    code = code.slice(0, lastImportEnd) + '\n' + inlineCode + code.slice(lastImportEnd);
  } else {
    code = inlineCode + code;
  }

  fs.writeFileSync(filePath, code, 'utf-8');
  console.log(`  ✅ Fixed ${file}`);
  fixedCount++;
}

console.log(`\n✅ Post-build fix complete! Fixed ${fixedCount} chunk(s).`);
