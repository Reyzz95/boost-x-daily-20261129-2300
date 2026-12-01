/*
 * Entry boost-x ini menyerahkan empat quote post publik milik @Mr_Pengki.
 * Daftar post sudah tersedia di POSTS.json; program hanya memeriksanya dan
 * meneruskan byte aslinya ke output, tanpa mengubah atau menerbitkan post.
 * Play code entry: makefun-oboe-bubble-tricycle.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

function checkedManifest(filename) {
  const bytes = readFileSync(filename);
  let manifest;
  try {
    manifest = JSON.parse(bytes.toString('utf8'));
  } catch {
    throw new Error('POSTS.json bukan JSON yang valid.');
  }

  if (
    manifest === null || typeof manifest !== 'object' ||
    !Array.isArray(manifest.posts) ||
    manifest.posts.length < 1 || manifest.posts.length > 4
  ) {
    throw new Error('POSTS.json.posts wajib berupa array dengan 1 sampai 4 URL post X; array kosong atau lebih dari 4 item ditolak.');
  }

  const allowedHosts = new Set([
    'x.com', 'www.x.com', 'mobile.x.com',
    'twitter.com', 'www.twitter.com', 'mobile.twitter.com',
  ]);
  for (const [index, address] of manifest.posts.entries()) {
    let post;
    try {
      if (typeof address !== 'string' || address !== address.trim()) {
        throw new Error('URL harus berupa string tanpa spasi di tepi.');
      }
      post = new URL(address);
      if (
        post.protocol !== 'https:' || !allowedHosts.has(post.hostname) ||
        post.username || post.password || post.port ||
        !/^\/(?:[A-Za-z0-9_]{1,15}|i\/web)\/status\/[0-9]+\/?$/.test(post.pathname)
      ) {
        throw new Error('Alamat bukan URL post X yang didukung.');
      }
    } catch {
      throw new Error(`posts[${index}] harus berupa URL post X HTTPS yang valid.`);
    }
  }
  return bytes;
}

try {
  const source = resolve(process.env.MAKEFUN_BOT_DIR ?? '/bot', 'POSTS.json');
  const payload = checkedManifest(source);
  const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
  mkdirSync(destination, { recursive: true });
  writeFileSync(resolve(destination, 'POSTS.json'), payload);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Entry boost-x gagal: ${message}`);
  process.exitCode = 1;
}
