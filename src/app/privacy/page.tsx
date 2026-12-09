import type { Metadata } from "next";
import PlaceholderNote from "@/components/PlaceholderNote";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy/" }, robots: { index: false } };

const sections: [string, string][] = [["Who we are","Cinexphere provides premium audio and home theatre solutions. [Registered business name and address to be confirmed.]"],["What we collect","When you send an enquiry or book a listening session, we receive the details you enter: your name, email address, phone number and the information you share about your room and requirements."],["How we use it","We use these details only to reply to you, arrange your session and prepare recommendations. [Retention period, legal basis and any third-party processors, such as the form delivery service, to be confirmed.]"],["Your choices","You can ask us to see, correct or delete the information we hold about you. [Contact route to be confirmed.]"],["Cookies","[Details of any analytics or cookies to be confirmed before launch.]"]];

export default function Page() {
  return (
    <section className="container-cx pb-28 pt-[calc(var(--header-h)+80px)]">
      <div className="max-w-[720px]">
        <p className="t-label text-silver">Legal</p>
        <h1 className="t-display mt-5">PRIVACY POLICY</h1>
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
