import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Img from "@/components/Img";
import AppLink from "@/components/AppLink";
import CTASection from "@/components/CTASection";
import ProcessTimeline from "@/components/ProcessTimeline";
import PlaceholderNote from "@/components/PlaceholderNote";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { href } from "@/lib/paths";

export const metadata: Metadata = {
  title: "About Us",
  description: "Cinexphere designs, supplies, installs and supports premium two-channel stereo and home theatre systems. Our story, philosophy and commitment.",
  alternates: { canonical: "/about/" },
};

const principles = [
  { t: "Customer First", d: "Understand customer needs and recommend the right solutions.", p: "We ask about the room, music and budget before naming products." },
  { t: "Quality & Performance", d: "Focus on genuine products and exceptional sound quality.", p: "We name genuine brands and real specs, never vague hype." },
  { t: "Honest Business", d: "Maintain transparency in pricing, product details and commitments.", p: "Every quote shows clear prices, inclusions and timelines." },
  { t: "Professional Service", d: "Ensure quality installation, neat workmanship and reliable support.", p: "We show finished, tidy installs and state response times plainly." },
  { t: "Technical Excellence", d: "Provide knowledgeable consultancy and properly matched systems.", p: "We explain why a system suits the room, in plain words." },
  { t: "Customer Satisfaction", d: "Build lasting relationships through trust and dependable service.", p: "We follow up after installation and invite feedback." },
  { t: "Business Integrity", d: "Maintain professionalism, financial discipline and ethical practices.", p: "We keep promises in writing and make no exaggerated claims." },
];

export default function About() {
  return (
    <>
      <PageHero label="About Us" title="A QUIET ROOM. A CLEAR SOUND." image="intro" alt="A lounge chair facing a pair of floor-standing speakers in a dark listening room"
        intro="Cinexphere designs, supplies, installs and supports premium two-channel stereo and home theatre systems." />

      <section className="section-y" aria-labelledby="story-title">
        <div className="container-cx grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeading id="story-title" label="Our story" title="BUILT AROUND THE WAY YOU LISTEN." /></div>
          <div className="t-body space-y-5 text-silver lg:col-span-6 lg:col-start-7" data-reveal>
            <p>Cinexphere exists for people who care how things sound. We bring together the equipment, the know-how and the installation skill to create systems that feel effortless to live with, whether that is a pair of speakers for late-night records or a dedicated cinema room for the whole family.</p>
            <p>Our work covers the full journey: consultancy and system design, supply of genuine, authorised products, professional installation, and the calibration and after-sales support that keep a system at its best.</p>
            
            <PlaceholderNote>Company history, founding details and team profiles will be added here once supplied by Cinexphere.</PlaceholderNote>
          </div>
        </div>
      </section>

      <section className="border-y border-charcoal" aria-label="Commitment">
        <div className="grid lg:grid-cols-2">
          <div className="zoom-wrap relative min-h-[420px]"><Img name="prod-bookshelf-cabinet" alt="Two wood-finish speaker cabinets side by side, showing the grain of the veneer" sizes="(min-width:1024px) 50vw, 100vw" className="absolute inset-0 h-full w-full object-cover" /></div>
          <div className="flex items-center px-[clamp(20px,5vw,64px)] py-20 lg:py-32">
            <figure className="max-w-xl" data-reveal>
              <figcaption className="t-label text-silver">Our commitment</figcaption>
              <blockquote className="t-h1 mt-6">{site.commitment}</blockquote>
            </figure>
          </div>
        </div>
      </section>

      <section className="section-y" aria-labelledby="philosophy-title">
        <div className="container-cx">
          <SectionHeading id="philosophy-title" label="Our philosophy" title="SEVEN PRINCIPLES WE WORK BY." intro="These guide every conversation, quote and installation." />
          <ol className="mt-16 grid border-t border-charcoal md:grid-cols-2 lg:grid-cols-3">
            {principles.map((x, i) => (
              <li key={x.t} className="border-b border-charcoal py-10 md:pr-10" data-reveal>
                <p className="t-label text-silver">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="t-h3 mt-4">{x.t}</h3>
                <p className="mt-3 text-white">{x.d}</p>
                <p className="mt-4 text-sm text-silver"><span className="t-label mr-2">In practice</span>{x.p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y border-t border-charcoal" aria-labelledby="voice-title">
        <div className="container-cx grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeading id="voice-title" label="How we talk to you" title="EXPERT, CALM AND HONEST." /></div>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7" data-reveal>
            {[
              ["Expert, not technical for its own sake", "We use specifications when they help you decide, then explain them simply."],
              ["Confident, not loud", "No “best ever” claims. We let the sound speak."],
              ["Warm and direct", "Short answers, plain words, and the question answered first."],
            ].map(([t, d]) => <div key={t}><h3 className="t-h3">{t}</h3><p className="mt-3 text-silver">{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section-y border-t border-charcoal" aria-labelledby="what-title">
        <div className="container-cx">
          <SectionHeading id="what-title" label="What we do" title="SEVEN AREAS OF EXPERTISE." />
          <ul className="mt-12 grid border-t border-charcoal md:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-charcoal">
                <AppLink href={href(`/services/${s.slug}`)} className="group flex items-baseline gap-6 py-6 pr-4">
                  <span className="t-label text-silver">{s.number}</span>
                  <span><span className="block group-hover:underline underline-offset-4">{s.name}</span><span className="text-sm text-silver">{s.short}</span></span>
                </AppLink>
              </li>
            ))}
          </ul>
          <div className="mt-20"><ProcessTimeline /></div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
