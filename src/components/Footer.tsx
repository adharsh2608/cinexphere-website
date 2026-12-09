import AppLink from "./AppLink";
import Logo from "./Logo";
import { nav, site, telHref, whatsappHref } from "@/content/site";
import { services } from "@/content/services";
import { href } from "@/lib/paths";

const TBC = ({ children }: { children: React.ReactNode }) => <span className="text-silver">{children}</span>;

export default function Footer() {
  const c = site.contact;
  const socials = site.social.filter((s) => s.url);
  return (
    <footer className="border-t border-charcoal bg-cinema">
      <div className="container-cx grid gap-14 py-20 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <AppLink href={href("/")} aria-label="Cinexphere home" className="inline-block"><Logo width={200} /></AppLink>
          <p className="mt-6 font-heading text-[13px] tracking-[0.12em] text-white">{site.tagline}</p>
          <p className="mt-6 max-w-sm text-silver">{site.description}</p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="t-label text-silver">Explore</h2>
          <ul className="mt-6 space-y-3">
            {nav.map((n) => <li key={n.path}><AppLink href={href(n.path)} className="hover:underline underline-offset-4">{n.label}</AppLink></li>)}
            <li><AppLink href={href("/book")} className="hover:underline underline-offset-4">Book a Listening Session</AppLink></li>
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="t-label text-silver">Our services</h2>
          <ul className="mt-6 space-y-3">
            {services.map((s) => <li key={s.slug}><AppLink href={href(`/services/${s.slug}`)} className="hover:underline underline-offset-4">{s.name}</AppLink></li>)}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="t-label text-silver">Contact</h2>
          <ul className="mt-6 space-y-3">
            <li>{c.phone ? <a href={telHref(c.phone)} className="hover:underline underline-offset-4">{c.phone}</a> : <TBC>Phone: to be confirmed</TBC>}</li>
            <li>{c.email ? <a href={`mailto:${c.email}`} className="hover:underline underline-offset-4">{c.email}</a> : <TBC>Email: to be confirmed</TBC>}</li>
            {c.whatsapp && <li><a href={whatsappHref(c.whatsapp)} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">WhatsApp</a></li>}
            <li>{c.address ? c.address.join(", ") : <TBC>Showroom address: to be confirmed</TBC>}</li>
          </ul>
          <h2 className="t-label mt-10 text-silver">Business hours</h2>
          {c.hours ? (
            <dl className="mt-4 space-y-1">{c.hours.map((h) => <div key={h.days} className="flex justify-between gap-6"><dt>{h.days}</dt><dd className="text-silver">{h.time}</dd></div>)}</dl>
          ) : <p className="mt-4"><TBC>To be confirmed</TBC></p>}
          <h2 className="t-label mt-10 text-silver">Follow</h2>
          {socials.length ? (
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">{socials.map((s) => <li key={s.name}><a href={s.url!} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">{s.name}</a></li>)}</ul>
          ) : <p className="mt-4"><TBC>Social media links: to be confirmed</TBC></p>}
        </div>
      </div>
      <div className="border-t border-charcoal">
        <div className="container-cx flex flex-col gap-4 py-8 text-sm text-silver md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Cinexphere. All rights reserved.</p>
          <ul className="flex gap-8">
            <li><AppLink href={href("/privacy")} className="hover:text-white hover:underline underline-offset-4">Privacy Policy</AppLink></li>
            <li><AppLink href={href("/terms")} className="hover:text-white hover:underline underline-offset-4">Terms and Conditions</AppLink></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
