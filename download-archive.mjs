// Radio Tulum — Bohème 2017 archive downloader
// Run once from the repo root: node download-archive.mjs
// Requires Node 18+ (built-in fetch). No extra packages needed.

import { mkdir, writeFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dir = dirname(fileURLToPath(import.meta.url));
const DEST = join(__dir, "public", "assets", "archive", "boheme-2017");

const BASE = "https://mir-s3-cdn-cf.behance.net/project_modules";

// 67 gallery images scraped from the live Behance page
const PATHS = [
  "1400/7224f555022937.597341cb0ab91.jpg",
  "1400/60f6ac55022937.597341cb09fed.jpg",
  "1400/a3b97555022937.597341cb0ae77.jpg",
  "1400/51a62155022937.597341cb0c490.jpg",
  "1400/312ddb55022937.597341cb0edb6.jpg",
  "max_1200/44425a55022937.597341cb09cda.jpg",
  "1400/b44a9a55022937.597341cb0beeb.jpg",
  "1400/04c63d55022937.597341cb0d957.jpg",
  "1400/1b229f55022937.597341cb0d0bc.jpg",
  "1400/eb8fc455022937.597341cb0cdd0.jpg",
  "1400/0d432b55022937.597341cb0f2b4.jpg",
  "1400/f4545255022937.597341cb0de72.jpg",
  "1400/0f4d8355022937.597341cb0e7fe.jpg",
  "1400/0c5ec255022937.597341cb0e204.jpg",
  "1400/4b25a455022937.597341cb0e514.jpg",
  "1400/7b522955022937.597341cb0a667.jpg",
  "1400/14eaca55022937.597341cb0b152.jpg",
  "max_1200/c1797255022937.597341cb0b644.jpg",
  "1400/186f7c55022937.597341cb0d66e.jpg",
  "max_1200/31d16c55022937.597341cb097ba.jpg",
  "1400/5c8b8955022937.597341cb0f7a0.jpg",
  "1400/d0469a55022937.597341cb0a39d.jpg",
  "1400/1728a255022937.597341cb0bbb6.jpg",
  "max_1200/b6efd255022937.597341cb0ca12.jpg",
  "1400/18014655022937.597341cb0faab.jpg",
  "1400/cf5cd455022937.597341cb13e5f.jpg",
  "1400/8c527155022937.597341cb152d0.jpg",
  "1400/f0f26c55022937.597341cb0fda9.jpg",
  "1400/4bbdfb55022937.597341cb1169a.jpg",
  "1400/601aa155022937.597341cb12cd1.jpg",
  "1400/0bc84755022937.597341cb13276.jpg",
  "1400/3a275355022937.597341cb14c0c.jpg",
  "1400/c5a65855022937.597341cb1422b.jpg",
  "1400/9c6b8755022937.597341cb13794.jpg",
  "1400/25870f55022937.597341cb12357.jpg",
  "max_1200/0e0ea455022937.597341cb10de9.jpg",
  "1400/573d2c55022937.597341cb102ab.jpg",
  "1400/cfb0cb55022937.597341cb14578.jpg",
  "1400/5bf02655022937.597341cb12712.jpg",
  "max_1200/988f0d55022937.597341cb11143.jpg",
  "1400/e7e73c55022937.597341cb10780.jpg",
  "1400/2347ac55022937.597341cb10a71.jpg",
  "max_1200/a4fd1855022937.597341cb11e0c.jpg",
  "1400/864c2755022937.597341cb16301.jpg",
  "1400/9f94fd55022937.597341cb15d84.jpg",
  "max_1200/2cc2bc55022937.597341cb14852.jpg",
  "1400/494d6255022937.597341cb13a8a.jpg",
  "1400/89661955022937.597341cb157b9.jpg",
  "1400/f9a11455022937.597341cb14f27.jpg",
  "1400/68c61055022937.597341cb183e1.jpg",
  "1400/bf63d855022937.597341cb1b6eb.jpg",
  "max_1200/f4935855022937.597341cb1a420.gif",
  "max_1200/48cd3155022937.597341cb176e9.gif",
  "max_1200/0ee90e55022937.597341cb16839.gif",
  "max_1200/fc57b055022937.597341cb19842.gif",
  "max_1200/209d8155022937.597341cb1b189.jpg",
  "max_1200/e34b8f55022937.597341cb195aa.jpg",
  "1400/8bf36a55022937.597341cb170a0.jpg",
  "max_1200/64ad6755022937.597341cb1cbc2.jpg",
  "1400/b0192655022937.597341cb1e0ee.jpg",
  "max_1200/568a5655022937.597341cb1fe5c.jpg",
  "1400/6e5f9055022937.597341cb1f5bc.jpg",
  "max_1200/3c26a055022937.597341cb20ba9.jpg",
  "1400/89065055022937.597341cb1f929.jpg",
  "1400/7ddca455022937.597341cb1db4e.jpg",
  "1400/dcbe4755022937.597341cb20331.jpg",
  "max_1200/af5f7855022937.597341cb1e5ea.jpg",
  "1400/9f467255022937.597341cb1d16e.jpg",
  "1400/9f191555022937.597342e8acd95.jpg",
];

const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  Referer: "https://www.behance.net/gallery/55022937/Radio-Tulum-Boheme",
};

async function download(url, dest) {
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = await res.arrayBuffer();
  await writeFile(dest, Buffer.from(buf));
  return buf.byteLength;
}

async function main() {
  await mkdir(DEST, { recursive: true });
  console.log(`Saving to: ${DEST}\n`);

  let ok = 0, fail = 0;

  for (let i = 0; i < PATHS.length; i++) {
    const p = PATHS[i];
    const ext = p.split(".").pop();
    const name = `boheme-${String(i + 1).padStart(2, "0")}.${ext}`;
    const url = `${BASE}/${p}`;
    const dest = join(DEST, name);

    try {
      const bytes = await download(url, dest);
      console.log(`✓  ${name}  (${(bytes / 1024).toFixed(0)} KB)`);
      ok++;
    } catch (e) {
      console.log(`✗  ${name}  — ${e.message}`);
      fail++;
    }
  }

  console.log(`\nFinished: ${ok} downloaded, ${fail} failed`);
}

main().catch(console.error);
