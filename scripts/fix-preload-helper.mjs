/**
 * Post-build script: Fix all cross-chunk static imports of admin-editor.
 *
 * Problem: Rollup places shared helpers (getDefaultExportFromCjs=pE, mermaid prism=N3,
 * preload helper=te, Streamdown=HM, etc.) in the 11MB admin-editor chunk.
 * Multiple eagerly-loaded chunks (react-core, vendor) statically import admin-editor
 * just to get these tiny helpers, forcing 11MB download on every page load.
 *
 * Fix: For each chunk that statically imports admin-editor, inline the needed
 * functions directly into that chunk. This eliminates all static imports of
 * admin-editor from eagerly-loaded chunks.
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
console.log(`Admin editor chunk: ${adminFile} (${(fs.statSync(path.join(assetsDir, adminFile)).size / 1024 / 1024).toFixed(1)}MB)`);

const adminCode = fs.readFileSync(path.join(assetsDir, adminFile), 'utf-8');

// Parse admin-editor's export statement to build a map: exportedName → localVarName
// e.g., "export{HM as W,te as _,pE as g,qve as i,N3 as m}" → {W:'HM', _:'te', g:'pE', i:'qve', m:'N3'}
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
 * Extract a function definition from admin-editor code.
 * Returns the full function body or null if not found.
 */
function extractFunction(code, varName) {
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
    let i = assignIdx + varName.length + 1; // skip "varName="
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
  
  const importedSymbols = importMatch[1]; // e.g., "g as la,m as _$"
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
    
    let funcCode = extractFunction(adminCode, adminVarName);
    if (!funcCode) {
      console.log(`  ⚠️  Could not extract function '${adminVarName}' from admin-editor`);
      allFound = false;
      break;
    }
    
    // Rename the function to match the local name used in this chunk
    if (adminVarName !== local) {
      funcCode = funcCode.replace(
        new RegExp(`\\b${adminVarName}\\b`, 'g'),
        local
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
  const lastImportMatch = code.match(/^import\{[^}]+\}from"[^"]+\.js";/gm);
  if (lastImportMatch) {
    const lastImport = lastImportMatch[lastImportMatch.length - 1];
    const lastImportIdx = code.lastIndexOf(lastImport) + lastImport.length;
    code = code.slice(0, lastImportIdx) + '\n' + inlineCode + code.slice(lastImportIdx);
  } else {
    // No other imports - add at the start
    code = inlineCode + code;
  }
  
  fs.writeFileSync(filePath, code, 'utf-8');
  console.log(`  ✅ Fixed ${file}`);
  fixedCount++;
}

console.log(`\n✅ Post-build fix complete! Fixed ${fixedCount} chunk(s).`);
if (fixedCount === 0) {
  console.log('No chunks needed fixing (admin-editor is already isolated).');
}
