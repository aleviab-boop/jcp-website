import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import type { RequestHandler } from 'express';

const defaultDirectory = resolve(import.meta.dirname, process.env.NODE_ENV === 'production' ? 'private/editions2027' : '../../dist/private/editions2027');

/** Register strictly after preview authentication, before all static handlers. */
export function createEditionsPreviewBundleHandler(directory = defaultDirectory): RequestHandler {
  return async (req, res, next) => {
    const pathname = decodeURIComponent(req.path);
    const match = /^\/assets\/(editions2027-private-[A-Za-z0-9_-]+\.js(?:\.map)?)$/.exec(pathname);
    if (!match) return next();
    res.set({ 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow', 'X-Content-Type-Options': 'nosniff' });
    res.vary('Cookie');
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.status(405).set('Allow', 'GET, HEAD').end();
      return;
    }
    try {
      const bytes = await readFile(resolve(directory, match[1]));
      res.type(match[1].endsWith('.map') ? 'application/json' : 'application/javascript').send(bytes);
    } catch {
      res.status(404).type('text').send('Preview bundle unavailable');
    }
  };
}
