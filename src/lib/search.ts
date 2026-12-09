import { services } from "@/content/services";
import { products, productTitle, categoryName, productCategories } from "@/content/products";
import { projects } from "@/content/projects";
import { nav } from "@/content/site";

export type SearchItem = { title: string; kind: string; path: string; text: string };

export const searchIndex: SearchItem[] = [
  ...nav.filter((n) => n.path !== "/").map((n) => ({ title: n.label, kind: "Page", path: n.path, text: n.label })),
  { title: "Book a Listening Session", kind: "Page", path: "/book", text: "book listening session demo audition appointment" },
  ...services.map((s) => ({ title: s.name, kind: "Service", path: `/services/${s.slug}`, text: `${s.name} ${s.short} ${s.intro}` })),
  ...productCategories.map((c) => ({ title: c.name, kind: "Product category", path: `/products?category=${c.slug}`, text: `${c.name} ${c.description}` })),
  ...products.map((p) => ({ title: productTitle(p), kind: `Product · ${categoryName(p.category)}`, path: `/products/${p.slug}`, text: `${productTitle(p)} ${categoryName(p.category)} ${p.summary} ${p.manufacturer ?? ""} ${p.model ?? ""}` })),
  ...projects.map((p) => ({ title: p.title, kind: "Project", path: `/projects/${p.slug}`, text: `${p.title} ${p.roomType}` })),
];

export function search(q: string, items: SearchItem[] = searchIndex): SearchItem[] {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return items
    .map((it) => {
      const hay = `${it.title} ${it.text}`.toLowerCase();
      const title = it.title.toLowerCase();
      let score = 0;
      for (const t of terms) { if (!hay.includes(t)) return null; score += title.includes(t) ? 3 : 1; }
      return { it, score };
    })
    .filter((x): x is { it: SearchItem; score: number } => !!x)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.it);
}
