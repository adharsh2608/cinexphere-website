import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import BookingForm from "@/components/BookingForm";
import ContactDetails from "@/components/ContactDetails";

export const metadata: Metadata = {
  title: "Book a Listening Session",
  description: "Request a Cinexphere listening session for two-channel stereo or home theatre, and talk through your room with our team.",
  alternates: { canonical: "/book/" },
};

const expect = [
  ["Before", "We confirm your session and ask a few questions about your room, so we can prepare the right system."],
  ["During", "Bring music or films you know well. Listen without pressure and ask anything."],
  ["After", "If you'd like to go further, we send recommendations in writing, with clear prices and inclusions."],
];

export default function Book() {
  return (
    <>
      <PageHero label="Book a Listening Session" title="HEAR THE DIFFERENCE FOR YOURSELF." image="detail" alt="A walnut floor-standing speaker in a dark room"
        intro="Choose stereo or home theatre, pick a time that suits you, and tell us a little about your room." />
      <section className="section-y !pt-20" aria-label="Booking">
        <div className="container-cx grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7"><BookingForm /></div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-32">
              <h2 className="t-h2">What to expect</h2>
              <ol className="mt-6 border-t border-charcoal">
                {expect.map(([t, d]) => (
                  <li key={t} className="border-b border-charcoal py-6"><p className="t-label text-silver">{t}</p><p className="mt-2">{d}</p></li>
                ))}
              </ol>
              <h2 className="t-h2 mt-14">Prefer to talk?</h2>
              <div className="mt-6 border-t border-charcoal"><ContactDetails /></div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
