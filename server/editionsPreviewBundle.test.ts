import express from 'express';
import { execFileSync } from 'node:child_process';
import { createHmac } from 'node:crypto';
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { registerEditionsPreviewAccess } from './services/editionsPreviewAccess';

const name = 'editions2027-private-fixture.js';
const source = 'export const privateFixture = "PRIVATE_PREVIEW_TEST_ONLY";';
const secret = 'private-bundle-test-only-key';
let directory: string;
let server: Server;
let base: string;
let cookie: string;

beforeEach(async () => {
  directory = await mkdtemp(join(tmpdir(), 'jcp-private-bundle-'));
  const publicDir = join(directory, 'dist/public/assets');
  await mkdir(publicDir, { recursive: true });
  await writeFile(join(publicDir, name), source);
  await writeFile(join(publicDir, name + '.map'), '{}');
  await writeFile(join(publicDir, 'public-fixture.js'), 'PUBLIC_ASSET');
  execFileSync(process.execPath, [fileURLToPath(new URL('../scripts/protect-editions-preview.mjs', import.meta.url)), directory]);
  const app = express();
  // Simulate the deployment platform serving public files BEFORE Node's gate.
  app.use('/assets', express.static(publicDir));
  registerEditionsPreviewAccess(app, { secret, bundleDirectory: join(directory, 'dist/private/editions2027') });
  app.use((_req, res) => res.status(404).send('Not found'));
  server = await new Promise<Server>(resolve => {
    const listening = app.listen(0, '127.0.0.1', () => resolve(listening));
  });
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const expires = String(Date.now() + 60000);
  cookie = 'jcp_editions_2027=' + expires + '.' + createHmac('sha256', secret).update('jcp_editions_2027:' + expires).digest('hex');
});

afterEach(async () => {
  if (server) await new Promise<void>(resolve => server.close(() => resolve()));
  if (directory) await rm(directory, { recursive: true, force: true });
});

describe('production private preview bundle boundary', () => {
  it('physically removes JavaScript and maps from the public artifact', async () => {
    await expect(access(join(directory, 'dist/public/assets', name))).rejects.toThrow();
    await expect(access(join(directory, 'dist/public/assets', name + '.map'))).rejects.toThrow();
    expect(await readFile(join(directory, 'dist/private/editions2027', name), 'utf8')).toBe(source);
  });

  it('denies the real asset URL without access even with a static host before the gate', async () => {
    for (const suffix of ['', '.map']) {
      const response = await fetch(base + '/assets/' + name + suffix);
      expect(response.status).toBe(401);
      expect(await response.text()).not.toContain(source);
    }
  });

  it('serves the exact private JavaScript only after access and prevents caching', async () => {
    const response = await fetch(base + '/assets/' + name, { headers: { Cookie: cookie } });
    expect(response.status).toBe(200);
    expect(await response.text()).toBe(source);
    expect(response.headers.get('Cache-Control')).toBe('private, no-store');
    expect(response.headers.get('X-Robots-Tag')).toBe('noindex, nofollow');
    expect(response.headers.get('Vary')).toContain('Cookie');
    expect(response.headers.get('Content-Type')).toContain('javascript');
  });

  it('does not turn missing private bundles into an HTML fallback', async () => {
    const response = await fetch(base + '/assets/editions2027-private-missing.js', { headers: { Cookie: cookie } });
    expect(response.status).toBe(404);
    expect(await response.text()).not.toContain('<html');
  });

  it('leaves public JavaScript available through the public static host', async () => {
    const response = await fetch(base + '/assets/public-fixture.js');
    expect(response.status).toBe(200);
    expect(await response.text()).toBe('PUBLIC_ASSET');
  });
});
