// Runs in GitHub Actions at publish time. Downloads the approved official portraits from FCTL's public API
// (no keys needed) into site/portraits/<key>.jpg, matching each character by title.
import {readFileSync, writeFileSync, mkdirSync} from "node:fs";
const API = "https://fctl-commercial-2-production.up.railway.app/v1/public/characters";
const wanted = JSON.parse(readFileSync("site/portraits.json", "utf8"));
const norm = t => String(t).normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/gi, "").toLowerCase();
const byTitle = new Map();
for (let offset = 0, guard = 0; offset !== null && guard < 200; guard++) {
  const r = await fetch(`${API}?limit=48&offset=${offset}`);
  if (!r.ok) throw new Error(`Listing page ${offset}: HTTP ${r.status}`);
  const page = await r.json();
  for (const item of page.items) byTitle.set(norm(item.title), item.id);
  offset = page.next_offset ?? null;
}
console.log(`Public catalogue: ${byTitle.size} characters`);
mkdirSync("site/portraits", {recursive: true});
const missing = [];
let saved = 0;
const queue = [...wanted];
async function worker() {
  for (let c = queue.shift(); c; c = queue.shift()) {
    const id = byTitle.get(norm(c.title));
    if (!id) { missing.push(c.title); continue; }
    let ok = false;
    for (let attempt = 0; attempt < 3 && !ok; attempt++) {
      const r = await fetch(`${API}/${id}/portrait`);
      if (r.ok && (r.headers.get("content-type") || "").startsWith("image/")) {
        writeFileSync(`site/portraits/${c.key}.jpg`, Buffer.from(await r.arrayBuffer()));
        saved++; ok = true;
      } else await new Promise(res => setTimeout(res, 1500));
    }
    if (!ok) missing.push(c.title);
  }
}
await Promise.all(Array.from({length: 4}, worker));
console.log(`Saved ${saved} of ${wanted.length} portraits`);
if (missing.length) console.log("Missing:", missing.join(", "));
if (saved < wanted.length - 5) throw new Error("Too many portraits missing; not publishing");
