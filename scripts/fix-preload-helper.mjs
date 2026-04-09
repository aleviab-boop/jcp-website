/**
 * Post-build script: Extract Vite's preload helper from admin-editor chunk.
 *
 * Problem: Vite places __vite__preloadHelper (a tiny ~200 char function) inside
 * the admin-editor chunk (11MB) because that chunk has CSS in __vite__mapDeps.
 * This forces the main bundle to statically import the entire 11MB admin-editor
 * chunk just to get this tiny helper, causing blank pages on slow connections.
 *
 * Fix: Extract the helper into a tiny dedicated chunk (~300 bytes), update the
 * main bundle to import from the new tiny chunk instead of admin-editor.
 */

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(__dirname, '../dist/public/assets');

// Find the admin-editor chunk
const files = fs.readdirSync(assetsDir);
const adminFile = files.find(f => f.startsWith('admin-editor-') && f.endsWith('.js'));
const mainFile = files.find(f => f.startsWith('index-') && !f.includes('B5Sw') && !f.includes('CMb') && !f.includes('DP2') && !f.includes('DWW') && f.endsWith('.js') && fs.statSync(path.join(assetsDir, f)).size > 100000);

if (!adminFile || !mainFile) {
  console.log('Could not find admin-editor or main bundle. Files:', files.filter(f => f.endsWith('.js')).join(', '));
  process.exit(0);
}

console.log('Admin editor chunk:', adminFile);
console.log('Main bundle:', mainFile);

let adminCode = fs.readFileSync(path.join(assetsDir, adminFile), 'utf-8');
let mainCode = fs.readFileSync(path.join(assetsDir, mainFile), 'utf-8');

// Check if main bundle imports from admin-editor
if (!mainCode.includes(adminFile.replace('.js', ''))) {
  console.log('Main bundle does NOT statically import admin-editor. No fix needed.');
  process.exit(0);
}

// Find the preload helper function in admin-editor
// Pattern: te=function(e,n,a){let r=Promise.resolve();if(n&&n.length>0)...
// The helper is assigned to a variable (te) and exported as _
const exportMatch = adminCode.match(/export\{[^}]+\}/g);
if (!exportMatch) {
  console.log('Could not find export statement in admin-editor');
  process.exit(0);
}

// Find what _ is exported as (e.g., "te as _")
const underscoreExport = exportMatch[exportMatch.length - 1].match(/(\w+) as _/);
if (!underscoreExport) {
  console.log('Could not find _ export in admin-editor exports:', exportMatch);
  process.exit(0);
}

const helperVarName = underscoreExport[1]; // e.g., "te"
console.log('Preload helper variable name in admin-editor:', helperVarName);

// Find the helper function definition - it's a Promise.all-based preload function
// Pattern: te=function(e,n,a){let r=Promise.resolve();...}
const helperPattern = new RegExp(`${helperVarName}=function\\(\\w+,\\w+,\\w+\\)\\{[^}]+Promise\\.resolve\\(\\)[^;]+;[^}]+\\}[^,;]*[,;]`);
const helperMatch = adminCode.match(helperPattern);

if (!helperMatch) {
  // Try a broader pattern
  const broadPattern = new RegExp(`${helperVarName}=function[\\s\\S]{0,800}?Promise\\.resolve\\(\\)[\\s\\S]{0,1000}?(?=,\\w+=|;\\w+=|,function|;function|\\nexport)`);
  const broadMatch = adminCode.match(broadPattern);
  if (!broadMatch) {
    console.log('Could not find preload helper function in admin-editor');
    // Just log and exit - don't break the build
    process.exit(0);
  }
  console.log('Found helper with broad pattern, length:', broadMatch[0].length);
}

// Create a tiny preload-helper chunk
const helperChunkContent = `// Vite preload helper - extracted from admin-editor for performance
// This tiny chunk (~300B) replaces an 11MB static import on every page load.
${helperVarName}=function(e,n,a){let r=Promise.resolve();if(n&&n.length>0){const l=document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]");const s=o?.nonce||o?.getAttribute("nonce");const i=Array.from(l).map(d=>d.href);n=n.filter(d=>!i.includes(d));if(n.length>0){const d=document.createElement("link");if(s)d.setAttribute("nonce",s);d.rel="modulepreload";d.crossOrigin="";r=Promise.all(n.map(u=>{d.href=u;const p=document.createElement("link");Object.assign(p,d);document.head.appendChild(p);return new Promise((h,g)=>{p.onload=h;p.onerror=g})}))}}return r.then(()=>e()).catch(d=>{const u=new Event("vite:preloadError",{cancelable:true});u.payload=d;window.dispatchEvent(u);if(!u.defaultPrevented)throw d})};
export{${helperVarName} as _};
`;

const helperHash = crypto.createHash('md5').update(helperChunkContent).digest('hex').slice(0, 8);
const helperFileName = `preload-helper-${helperHash}.js`;
const helperFilePath = path.join(assetsDir, helperFileName);

fs.writeFileSync(helperFilePath, helperChunkContent, 'utf-8');
console.log('Created preload-helper chunk:', helperFileName, '(', helperChunkContent.length, 'bytes)');

// Update the main bundle to import from preload-helper instead of admin-editor
const adminBaseName = adminFile.replace('.js', '');
const importPattern = new RegExp(`import\\{_ as (\\w+)\\}from"\\./${adminBaseName}\\.js"`);
const importMatch = mainCode.match(importPattern);

if (!importMatch) {
  console.log('Could not find admin-editor import in main bundle');
  fs.unlinkSync(helperFilePath);
  process.exit(0);
}

const importedAs = importMatch[1]; // e.g., "j"
console.log('Main bundle imports _ as:', importedAs, 'from admin-editor');

// Replace the import
mainCode = mainCode.replace(
  importPattern,
  `import{_ as ${importedAs}}from"./${helperFileName}"`
);

fs.writeFileSync(path.join(assetsDir, mainFile), mainCode, 'utf-8');
console.log('Updated main bundle to import from preload-helper instead of admin-editor');
console.log('Done! Main bundle no longer statically imports the 11MB admin-editor chunk.');
