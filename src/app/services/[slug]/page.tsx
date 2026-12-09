import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import AppLink from "@/components/AppLink";
import CTASection from "@/components/CTASection";
import ProcessTimeline from "@/components/ProcessTimeline";
import SectionHeading from "@/components/SectionHeading";
import { IconCheck } from "@/components/Icons";
import { services, getService } from "@/content/services";
import { href } from "@/lib/paths";

export const dynamicParams = false;
export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return { title: s.name, description: `${s.short} ${s.intro}`.slice(0, 160), alternates: { canonical: `/services/${s.slug}/` } };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const idx = services.indexOf(s);
  const related = [services[(idx + 1) % services.length], services[(idx + 2) % services.length], services[(idx + 6) % services.length]];
  const jsonLd = { "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.short, provider: { "@type": "Organization", name: "Cinexphere" } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero label={`Service ${s.number}`} title={s.name.toUpperCase()} image={s.image} alt={s.alt} intro={s.short}>
        <AppLink href={href("/book")} className="btn btn-primary">Book a Listening Session</AppLink>
        <AppLink href={href("/contact", { topic: s.name })} className="btn btn-secondary">Enquire about this service</AppLink>
      </PageHero>

      <nav aria-label="Breadcrumb" className="container-cx pt-10 text-sm text-silver">
        <ol className="flex flex-wrap gap-2">
          <li><AppLink href={href("/")} className="hover:text-white">Home</AppLink> /</li>
          <li><AppLink href={href("/services")} className="hover:text-white">Our Services</AppLink> /</li>
          <li aria-current="page" className="text-white">{s.name}</li>
        </ol>
      </nav>

      <section className="section-y !pt-16" aria-labelledby="overview">
        <div className="container-cx grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="overview" className="t-h1" data-reveal>Overview</h2>
            <p className="t-body mt-6 text-silver" data-reveal>{s.intro}</p>
            <h3 className="t-label mt-12 text-silver">Ideal for</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.idealFor.map((x) => <li key={x} className="border border-charcoal px-4 py-2 text-sm">{x}</li>)}
            </ul>
          </div>
          <div className="lg:col-span-5 lg:col-start-8" data-reveal>
            <div className="border border-charcoal p-8 md:p-10">
              <h2 className="t-h2">What&apos;s included</h2>
              <ul className="mt-8 space-y-5">
                {s.includes.map((x) => <li key={x} className="flex gap-4"><IconCheck className="mt-0.5 flex-none" /><span>{x}</span></li>)}
              </ul>
              <p className="t-caption mt-8">Every quote lists exactly what is included, with clear prices and timelines.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y border-t border-charcoal" aria-labelledby="how">
        <div className="container-cx">
          <SectionHeading id="how" label="How we work" title="FOUR STAGES. ONE TEAM." />
          <div className="mt-16"><ProcessTimeline /></div>
        </div>
      </section>

      <section className="section-y border-t border-charcoal" aria-labelledby="related">
        <div className="container-cx">
          <SectionHeading id="related" label="Related services" title="YOU MAY ALSO NEED." display={false} />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {related.map((r) => <ServiceCard key={r.slug} s={r} />)}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
