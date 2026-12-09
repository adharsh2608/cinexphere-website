/**
 * Turns the CX_PREVIEW static export into a flat, self-contained folder that
 * works from any sub-path (used for the private Claude artifact preview):
 *  - every page moves to the root: services/x/index.html -> services__x.html
 *  - the "/__CX__" asset prefix is removed so all URLs are relative to the root
 *  - font URLs inside CSS become relative to the CSS file
 *  - "_next/" becomes "nx/" (the artifact host reserves names that start with "_")
 * Output: ./preview
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const src = path.join(root, ".next-preview");
const dest = path.join(root, "preview");
fs.rmSync(dest, { recursive: true, force: true });

const SKIP = new Set(["cache", "server", "types", "diagnostics", "build", "static-paths", "trace", "standalone", "_not-found", "404"]);
function walk(dir, rel = "") {
  for (const name of fs.readdirSync(dir)) {
    const abs = path.join(dir, name), r = path.join(rel, name);
    const st = fs.statSync(abs);
    if (st.isDirectory()) { if (!rel && SKIP.has(name)) continue; walk(abs, r); continue; }
    if (name.endsWith(".txt") || name.endsWith(".map") || name.startsWith("_")) continue; // RSC payloads and build manifests are unused here // RSC payloads are not used in the preview
    if (!rel && /\.(json|trace)$|^BUILD_ID$|^trace$|^package\.json$/.test(name)) continue;
    let out = r.replace(/^_next(\/|\\)/, "nx$1");
    if (name.endsWith(".html")) out = r === "index.html" || r === "404.html" ? r : r.replace(/\/index\.html$/, "").split(path.sep).join("__") + ".html";
    const target = path.join(dest, out);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    let buf = fs.readFileSync(abs);
    const fix = (t) => t.replaceAll("/__CX__/_next/", "nx/").replaceAll("/__CX__/", "");
    if (name.endsWith(".html")) buf = Buffer.from(fix(buf.toString("utf8")));
    else if (name.endsWith(".css")) buf = Buffer.from(buf.toString("utf8").replaceAll("/__CX__/_next/static/", "../").replaceAll("/__CX__/", ""));
    else if (name.endsWith(".js")) buf = Buffer.from(fix(buf.toString("utf8")));
    fs.writeFileSync(target, buf);
  }
}
walk(src);
const pages = fs.readdirSync(dest).filter((f) => f.endsWith(".html"));
console.log(`preview written to ${dest} (${pages.length} pages)`);
