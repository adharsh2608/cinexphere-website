import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Img from "@/components/Img";
import AppLink from "@/components/AppLink";
import CTASection from "@/components/CTASection";
import SectionHeading from "@/components/SectionHeading";
import ProcessTimeline from "@/components/ProcessTimeline";
import { services } from "@/content/services";
import { href } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Two-channel stereo, home theatre, equipment sales, installation, consultancy, system design and after-sales support from Cinexphere.",
  alternates: { canonical: "/services/" },
};

export default function Services() {
  return (
    <>
      <PageHero label="Our Services" title="EVERYTHING YOUR SYSTEM NEEDS." image="theatre" alt="A dedicated home theatre with two rows of recliner seats facing a wide screen"
        intro="Seven areas of expertise, delivered by one team: from the first conversation to calibration years later." />
      <nav aria-label="Services on this page" className="sticky top-[var(--header-h)] z-20 hidden border-b border-charcoal bg-cinema lg:block">
        <ul className="container-cx flex gap-8 overflow-x-auto py-4 [scrollbar-width:none]">
          {services.map((s) => (
            <li key={s.slug} className="flex-none">
              <AppLink href={href(`/services/${s.slug}`)} className="t-label text-silver hover:text-white">{s.number} {s.name}</AppLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="container-cx">
        {services.map((s, i) => (
          <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-t`} className="grid items-center gap-10 border-b border-charcoal py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
            <AppLink href={href(`/services/${s.slug}`)} tabIndex={-1} aria-hidden className={`zoom-wrap relative block aspect-[4/3] lg:col-span-7 ${i % 2 ? "lg:order-2 lg:col-start-6" : ""}`} data-reveal="fade">
              <Img name={s.image} alt="" sizes="(min-width:1024px) 58vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
            </AppLink>
            <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1 lg:col-start-1" : ""}`} data-reveal>
              <p className="t-label text-silver">{s.number}</p>
              <h2 id={`${s.slug}-t`} className="t-h1 mt-4">{s.name}</h2>
              <p className="mt-3 text-white">{s.short}</p>
              <p className="t-body mt-6 text-silver">{s.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <AppLink href={href(`/services/${s.slug}`)} className="btn btn-secondary btn-sm">Learn more</AppLink>
                <AppLink href={href("/contact", { topic: s.name })} className="btn btn-primary btn-sm">Enquire</AppLink>
              </div>
            </div>
          </section>
        ))}
      </div>
      <section className="section-y" aria-labelledby="process-title">
        <div className="container-cx">
          <SectionHeading id="process-title" label="Our process" title="FOUR STAGES. ONE TEAM." />
          <div className="mt-16"><ProcessTimeline /></div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
