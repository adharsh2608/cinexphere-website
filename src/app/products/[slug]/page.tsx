import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Img from "@/components/Img";
import AppLink from "@/components/AppLink";
import ProductCard from "@/components/ProductCard";
import PlaceholderNote from "@/components/PlaceholderNote";
import CTASection from "@/components/CTASection";
import SpecAccordion from "@/components/SpecAccordion";
import ProductGallery from "@/components/ProductGallery";
import { products, getProduct, productTitle, categoryName, productCategories, specGroups } from "@/content/products";
import { href } from "@/lib/paths";

export const dynamicParams = false;
export function generateStaticParams() { return products.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return { title: productTitle(p), description: p.summary, alternates: { canonical: `/products/${p.slug}/` }, robots: p.placeholder ? { index: false } : undefined };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const cat = productCategories.find((c) => c.slug === p.category)!;
  const related = products.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <>
      <section className="pt-[calc(var(--header-h)+32px)]" aria-labelledby="product-title">
        <nav aria-label="Breadcrumb" className="container-cx text-sm text-silver">
          <ol className="flex flex-wrap gap-2">
            <li><AppLink href={href("/")} className="hover:text-white">Home</AppLink> /</li>
            <li><AppLink href={href("/products")} className="hover:text-white">Products</AppLink> /</li>
            <li><AppLink href={href("/products", { category: cat.slug })} className="hover:text-white">{cat.name}</AppLink> /</li>
            <li aria-current="page" className="text-white">{productTitle(p)}</li>
          </ol>
        </nav>
        <div className="container-cx grid gap-12 py-12 lg:grid-cols-12 lg:gap-16 lg:py-16">
          <div className="lg:col-span-7">
            {p.photo ? (
              <ProductGallery shots={[{ image: p.image, alt: p.alt }, ...(p.gallery ?? [])]} />
            ) : (
              <div className="zoom-wrap relative aspect-[4/3] border border-charcoal page-enter">
                <Img name={p.image} alt={p.alt} priority sizes="(min-width:1024px) 58vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
                {p.placeholder && <span className="badge absolute left-4 top-4">Illustrative render</span>}
              </div>
            )}
          </div>
          <div className="lg:col-span-5">
            <p className="t-label text-silver">{cat.name}</p>
            <h1 id="product-title" className="t-h1 mt-4">{productTitle(p)}</h1>
            <p className="mt-2 text-silver">{p.manufacturer && p.model ? `${p.manufacturer} · ${p.model}` : "Manufacturer and model to be confirmed"}</p>
            <p className="t-body mt-6">{p.summary}</p>
            {p.placeholder && <PlaceholderNote className="mt-8">This is a placeholder listing. No product details have been invented: they will be added once supplied and verified.</PlaceholderNote>}
            <div className="mt-8 border-t border-charcoal pt-6">
              <p className="t-label text-silver">Price</p>
              <p className="mt-2 text-lg">{p.price ?? <span className="text-silver">To be confirmed. Ask us for a written quote.</span>}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <AppLink href={href("/contact", { product: p.slug })} className="btn btn-primary">Enquire Now</AppLink>
              <AppLink href={href("/book")} className="btn btn-secondary">Book a Listening Session</AppLink>
            </div>
            <a href="#specifications" className="link-cx mt-8 inline-block">View specifications</a>
          </div>
        </div>
      </section>

      <section id="specifications" className="border-t border-charcoal section-y !py-24" aria-labelledby="specs-title">
        <div className="container-cx grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32" data-reveal>
              <p className="eyebrow-cx"><span aria-hidden className="signal-mark" />Specifications</p>
              <h2 id="specs-title" className="t-h1 mt-5">EVERY FIGURE,<br />VERIFIED.</h2>
              <p className="t-body mt-6 text-silver">Acoustic, electrical and physical details, grouped so they are quick to read and easy to compare.</p>
              <p className="t-caption mt-6 max-w-sm border-l border-charcoal pl-4 text-silver">Figures are added only once confirmed with the manufacturer. Until then, each value reads &ldquo;To be confirmed&rdquo;.</p>
            </div>
          </div>
          <div className="lg:col-span-7" data-reveal>
            <SpecAccordion groups={specGroups(p)} caption={`Specifications for ${productTitle(p)}`} />
          </div>
        </div>
      </section>

      <section className="border-t border-charcoal section-y !py-20" aria-labelledby="more">
        <div className="container-cx">
          <h2 id="more" className="t-h1">More products</h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">{related.map((r) => <li key={r.slug}><ProductCard p={r} /></li>)}</ul>
          <p className="mt-10"><AppLink href={href("/products")} className="link-cx">Back to all {categoryName(p.category) === cat.name ? "products" : "products"}</AppLink></p>
        </div>
      </section>
      <CTASection />
    </>
  );
}
