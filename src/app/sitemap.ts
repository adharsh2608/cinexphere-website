import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { products } from "@/content/products";
import { projects } from "@/content/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "about", "services", "products", "projects", "contact", "book", "privacy", "terms",
    ...services.map((s) => `services/${s.slug}`), ...products.map((p) => `products/${p.slug}`), ...projects.map((p) => `projects/${p.slug}`)];
  return paths.map((p) => ({ url: `${site.url}/${p}${p ? "/" : ""}` }));
}
