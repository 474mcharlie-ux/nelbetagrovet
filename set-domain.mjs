#!/usr/bin/env node
/* Sets your real domain everywhere it is needed (canonical tags, share tags,
   structured data, sitemap.xml, robots.txt, llms.txt).

   Usage:   node set-domain.mjs yourdomain.co.ke
   Run it once, from the folder that contains index.html, before you upload. */
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const TOKEN = "__SITE_URL__";
const input = (process.argv[2] || "").trim();
if (!input) { console.error("Give your domain, e.g.  node set-domain.mjs nelbetagrovet.co.ke"); process.exit(1); }

const host = input.replace(/^https?:\/\//i, "").replace(/\/.*$/, "").toLowerCase();
if (!/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(host)) {
  console.error("That does not look like a domain name: " + input); process.exit(1);
}
const site = "https://" + host;

const exts = new Set([".html", ".txt", ".xml", ".webmanifest", ".json"]);
let files = 0, hits = 0;
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!exts.has(extname(name))) continue;
    const text = readFileSync(p, "utf8");
    if (!text.includes(TOKEN)) continue;
    hits += text.split(TOKEN).length - 1;
    writeFileSync(p, text.split(TOKEN).join(site));
    files++;
  }
})(".");

if (!hits) { console.error("Nothing to change: the domain has already been set."); process.exit(1); }
console.log("Done. Set " + site + " in " + files + " files (" + hits + " places).");
