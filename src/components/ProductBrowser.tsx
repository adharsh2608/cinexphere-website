"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";
import { IconSearch } from "./Icons";
import { products, productCategories, productTitle, categoryName } from "@/content/products";
import AppLink from "./AppLink";
import { href } from "@/lib/paths";

export default function ProductBrowser() {
  const fromUrl = useSearchParams().get("category");
  const [picked, setCat] = useState<string | null>(null);
  const cat = picked ?? (fromUrl && productCategories.some((x) => x.slug === fromUrl) ? fromUrl : "all");
  const [q, setQ] = useState("");

  const choose = (c: string) => {
    setCat(c);
    try {
      const u = new URL(window.location.href);
      if (c === "all") u.searchParams.delete("category"); else u.searchParams.set("category", c);
      window.history.replaceState(window.history.state, "", u);
    } catch { /* sandboxed preview: ignore */ }
  };

  const visible = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return new Set(products.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      const hay = `${productTitle(p)} ${categoryName(p.category)} ${p.summary} ${p.manufacturer ?? ""} ${p.model ?? ""} ${p.specs.map((s) => `${s.label} ${s.value ?? ""}`).join(" ")}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    }).map((p) => p.slug));
  }, [cat, q]);

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-charcoal pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div role="group" aria-label="Filter by category" className="-mx-5 flex gap-2 overflow-x-auto [scrollbar-width:none] px-5 pb-1 lg:mx-0 lg:flex-wrap lg:px-0">
          <button type="button" className="chip" aria-pressed={cat === "all"} onClick={() => choose("all")}>All</button>
          {productCategories.map((c) => (
            <button key={c.slug} type="button" className="chip" aria-pressed={cat === c.slug} onClick={() => choose(c.slug)}>{c.name}</button>
          ))}
        </div>
        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="product-search" className="sr-only">Search products</label>
          <IconSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-silver" />
          <input id="product-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" className="field pl-12" />
        </div>
      </div>
      <p className="t-caption mt-6" aria-live="polite">{visible.size} {visible.size === 1 ? "product" : "products"}{cat !== "all" ? ` in ${categoryName(cat)}` : ""}{q ? ` matching “${q}”` : ""}</p>
      <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {products.map((p) => (
          <li key={p.slug} hidden={!visible.has(p.slug)}><ProductCard p={p} headingLevel={2} /></li>
        ))}
      </ul>
      {visible.size === 0 && (
        <div className="border border-charcoal p-10 text-center">
          <p className="t-h2">No products match your search.</p>
          <p className="mt-4 text-silver">Try another term, or <button type="button" className="link-cx" onClick={() => { setQ(""); choose("all"); }}>show all products</button>. You can also <AppLink href={href("/contact")} className="link-cx">ask our team</AppLink>.</p>
        </div>
      )}
    </div>
  );
}
