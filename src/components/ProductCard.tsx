import AppLink from "./AppLink";
import Img from "./Img";
import { type Product, categoryName, productTitle } from "@/content/products";
import { href } from "@/lib/paths";

export default function ProductCard({ p, headingLevel = 3 }: { p: Product; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const keySpecs = p.specs.slice(0, 3);
  return (
    <article className="group flex h-full flex-col border border-charcoal bg-cinema transition-colors duration-500 hover:border-silver" data-reveal>
      <AppLink href={href(`/products/${p.slug}`)} className="zoom-wrap relative block aspect-[4/3] bg-cinema" tabIndex={-1} aria-hidden>
        <Img name={p.image} alt="" sizes="(min-width:1280px) 25vw, (min-width:768px) 50vw, 100vw" className={`absolute inset-0 h-full w-full object-cover ${p.photo ? "object-[50%_40%]" : ""}`} />
        {p.placeholder && <span className="badge absolute left-4 top-4">Placeholder</span>}
      </AppLink>
      <div className="flex flex-1 flex-col p-6">
        <p className="t-label text-silver">{categoryName(p.category)}</p>
        <H className="t-h3 mt-3">
          <AppLink href={href(`/products/${p.slug}`)} className="hover:underline underline-offset-4">{productTitle(p)}</AppLink>
        </H>
        <p className="mt-1 text-sm text-silver">{p.manufacturer && p.model ? `${p.manufacturer} · ${p.model}` : "Manufacturer and model to be confirmed"}</p>
        <dl className="mt-5 space-y-2 border-t border-charcoal pt-5 text-sm">
          {keySpecs.map((s) => (
            <div key={s.label} className="flex justify-between gap-4">
              <dt className="text-silver">{s.label}</dt>
              <dd className="text-right">{s.value ?? <span className="text-silver">To be confirmed</span>}</dd>
            </div>
          ))}
        </dl>
        {p.price && <p className="mt-5 text-lg">{p.price}</p>}
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <AppLink href={href(`/products/${p.slug}`)} className="btn btn-secondary btn-sm flex-1">View Details</AppLink>
          <AppLink href={href("/contact", { product: p.slug })} className="btn btn-primary btn-sm flex-1">Enquire Now</AppLink>
        </div>
      </div>
    </article>
  );
}
