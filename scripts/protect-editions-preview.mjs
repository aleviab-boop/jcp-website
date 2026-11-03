import { mkdir, readdir, rename, rm } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(process.argv[2] || '.');
const publicAssets = resolve(root, 'dist/public/assets');
const privateAssets = resolve(root, 'dist/private/editions2027');
const files = (await readdir(publicAssets)).filter(name => /^editions2027-private-[A-Za-z0-9_-]+\.js(?:\.map)?$/.test(name));
if (files.filter(name => name.endsWith('.js')).length !== 1) {
  throw new Error('Expected exactly one private preview JavaScript bundle');
}
await rm(privateAssets, { recursive: true, force: true });
await mkdir(privateAssets, { recursive: true });
for (const file of files) await rename(resolve(publicAssets, file), resolve(privateAssets, file));
console.log('Private preview bundle removed from public static assets; Node access gate required.');
