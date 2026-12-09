import { site, telHref, whatsappHref } from "@/content/site";
import { IconChat, IconClock, IconMail, IconPhone, IconPin } from "./Icons";

const Row = ({ Icon, label, children }: { Icon: typeof IconPhone; label: string; children: React.ReactNode }) => (
  <div className="flex gap-5 border-b border-charcoal py-6">
    <Icon className="mt-0.5 flex-none text-white" />
    <div><p className="t-label text-silver">{label}</p><div className="mt-2">{children}</div></div>
  </div>
);
const TBC = () => <span className="text-silver">To be confirmed</span>;

/** Contact panel. Phone, email and WhatsApp become clickable as soon as they are set in content/site.ts. */
export default function ContactDetails() {
  const c = site.contact;
  return (
    <div>
      <Row Icon={IconPhone} label="Call us">{c.phone ? <a href={telHref(c.phone)} className="link-cx">{c.phone}</a> : <TBC />}</Row>
      <Row Icon={IconMail} label="Email">{c.email ? <a href={`mailto:${c.email}`} className="link-cx break-all">{c.email}</a> : <TBC />}</Row>
      <Row Icon={IconChat} label="WhatsApp">{c.whatsapp ? <a href={whatsappHref(c.whatsapp)} target="_blank" rel="noopener noreferrer" className="link-cx">Message us on WhatsApp</a> : <span className="text-silver">Available once a verified number is added</span>}</Row>
      <Row Icon={IconPin} label="Showroom">{c.address ? <address className="not-italic">{c.address.map((l) => <span key={l} className="block">{l}</span>)}</address> : <TBC />}</Row>
      <Row Icon={IconClock} label="Business hours">
        {c.hours ? <dl>{c.hours.map((h) => <div key={h.days} className="flex justify-between gap-6"><dt>{h.days}</dt><dd className="text-silver">{h.time}</dd></div>)}</dl> : <TBC />}
      </Row>
    </div>
  );
}
