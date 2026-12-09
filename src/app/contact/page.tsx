import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import ContactDetails from "@/components/ContactDetails";
import AppLink from "@/components/AppLink";
import { site } from "@/content/site";
import { IconPin } from "@/components/Icons";
import { href } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Cinexphere about stereo and home theatre systems, products, installation or support.",
  alternates: { canonical: "/contact/" },
};

export default function Contact() {
  const c = site.contact;
  return (
    <>
      <PageHero label="Contact" title="LET'S TALK ABOUT YOUR ROOM." image="svc-design" alt="Low view across a listening room towards walnut floor-standing speakers"
        intro="Tell us what you listen to, what you watch and the space you have. We'll answer the question first, then help you plan the rest." />
      <section className="section-y !pt-20" aria-labelledby="form-title">
        <div className="container-cx grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="form-title" className="t-h1">Send us an enquiry</h2>
            <p className="t-body mt-4 text-silver">Prefer to hear a system first? <AppLink href={href("/book")} className="link-cx">Book a listening session</AppLink>.</p>
            <div className="mt-10"><Suspense fallback={<div className="min-h-[640px]" />}><EnquiryForm /></Suspense></div>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9" aria-labelledby="details-title">
            <h2 id="details-title" className="t-h2">Contact details</h2>
            <div className="mt-6 border-t border-charcoal"><ContactDetails /></div>
          </aside>
        </div>
      </section>
      <section className="border-t border-charcoal" aria-labelledby="location-title">
        <div className="container-cx py-20">
          <h2 id="location-title" className="t-h1">Location</h2>
          <div className="mt-10 flex min-h-[320px] flex-col items-center justify-center gap-4 border border-charcoal bg-charcoal p-10 text-center">
            <IconPin size={32} />
            {c.address ? (
              <>
                <address className="not-italic">{c.address.join(", ")}</address>
                {c.mapUrl && <a href={c.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm mt-2">Open in Maps</a>}
              </>
            ) : <p className="max-w-md text-white">A map and directions will appear here once the showroom address is confirmed.</p>}
          </div>
        </div>
      </section>
    </>
  );
}
