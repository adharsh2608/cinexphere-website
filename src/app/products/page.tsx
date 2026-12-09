import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import ProductBrowser from "@/components/ProductBrowser";
import PlaceholderNote from "@/components/PlaceholderNote";
import CTASection from "@/components/CTASection";
import { productCategories } from "@/content/products";

export const metadata: Metadata = {
  title: "Products",
  description: "Floor-standing and bookshelf speakers, subwoofers, amplifiers, AV receivers, stereo and home theatre systems, and audio accessories from Cinexphere.",
  alternates: { canonical: "/products/" },
};

export default function Products() {
  return (
    <>
      <PageHero label="Products" title="GENUINE EQUIPMENT, PROPERLY MATCHED." image="prod-theatre-system" alt="Floor-standing speakers, a centre speaker and a subwoofer on a dark studio backdrop"
        intro="Every product we supply is genuine and authorised, and recommended for how well it suits your room and system." />
      <section className="section-y !pt-16" aria-label="Product catalogue">
        <div className="container-cx">
          <PlaceholderNote className="mb-10">This catalogue shows placeholder listings with illustrative renders. Manufacturers, models, specifications and prices will be added once Cinexphere has supplied and verified them. You can still enquire about any category.</PlaceholderNote>
          <Suspense><ProductBrowser /></Suspense>
        </div>
      </section>
      <section className="border-t border-charcoal section-y" aria-labelledby="cats">
        <div className="container-cx">
          <h2 id="cats" className="t-h1">Product categories</h2>
          <dl className="mt-10 grid gap-x-10 border-t border-charcoal md:grid-cols-2">
            {productCategories.map((c) => (
              <div key={c.slug} className="border-b border-charcoal py-6">
                <dt className="t-h3">{c.name}</dt><dd className="mt-2 text-silver">{c.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <CTASection />
    </>
  );
}
