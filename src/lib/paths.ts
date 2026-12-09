/**
 * Path helpers.
 *
 * Normal builds use root-relative URLs ("/about/") and Next.js client routing.
 * The private preview build (CX_PREVIEW=1) is hosted under an unknown sub-path,
 * so scripts/make-preview.mjs flattens every page into the root folder
 * ("services/home-theatre-systems/" becomes "services__home-theatre-systems.html")
 * and all URLs are plain relative ones. Always build internal URLs through these helpers.
 */
export const IS_PREVIEW = process.env.NEXT_PUBLIC_CX_PREVIEW === "1";

/** Sub-path the site is served from (e.g. "/cinexphere-website" on GitHub Pages). next/link adds it to links itself. */
export const BASE_PATH = IS_PREVIEW ? "" : (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

export function href(path: string, query?: Record<string, string>): string {
  const [p, hash] = path.split("#");
  const clean = p.replace(/^\/+|\/+$/g, "");
  let url = IS_PREVIEW ? `${clean ? clean.replaceAll("/", "__") : "index"}.html` : `/${clean}${clean ? "/" : ""}`;
  if (query && Object.keys(query).length) url += `?${new URLSearchParams(query).toString()}`;
  if (hash) url += `#${hash}`;
  return url;
}

export function asset(path: string): string {
  const clean = path.replace(/^\/+/, "");
  return IS_PREVIEW ? clean : `${BASE_PATH}/${clean}`;
}

/** Normalised pathname ("/services/home-theatre-systems") for active-link checks. */
export function normalisePath(pathname: string): string {
  if (IS_PREVIEW && pathname.endsWith("/index.html")) return "/";
  const p = pathname.replace(/index\.html$/, "").replace(/\/+$/, "");
  if (IS_PREVIEW) {
    const file = p.split("/").pop() || "";
    if (file.endsWith(".html")) return file === "index.html" ? "/" : "/" + file.replace(/\.html$/, "").replaceAll("__", "/");
  }
  return p || "/";
}
