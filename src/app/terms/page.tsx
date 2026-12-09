import type { Metadata } from "next";
import PlaceholderNote from "@/components/PlaceholderNote";

export const metadata: Metadata = { title: "Terms and Conditions", alternates: { canonical: "/terms/" }, robots: { index: false } };

const sections: [string, string][] = [["About these terms","These terms will govern the use of this website and Cinexphere services. [Final wording to be supplied or approved by Cinexphere.]"],["Quotes and pricing","Every quote will state prices, inclusions and timelines in writing. [Validity period and payment terms to be confirmed.]"],["Products","We supply genuine, authorised products. [Warranty handling and returns terms to be confirmed.]"],["Installation and support","[Scope of installation, site access, and after-sales support terms to be confirmed.]"],["Website content","Product images on this preview are illustrative renders. [Content and liability wording to be confirmed.]"]];

export default function Page() {
  return (
    <section className="container-cx pb-28 pt-[calc(var(--header-h)+80px)]">
      <div className="max-w-[720px]">
        <p className="t-label text-silver">Legal</p>
        <h1 className="t-display mt-5">TERMS AND CONDITIONS</h1>
        <PlaceholderNote className="mt-10">Draft for review. This page must be completed and checked by Cinexphere (and, ideally, a legal adviser) before the site goes live. Items in square brackets are not yet confirmed.</PlaceholderNote>
        <div className="mt-14 space-y-12">
          {sections.map(([h, t]) => (
            <div key={h}><h2 className="t-h2">{h}</h2><p className="t-body mt-4 text-silver">{t}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
