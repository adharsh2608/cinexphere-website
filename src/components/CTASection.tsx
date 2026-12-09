import AppLink from "./AppLink";
import Img from "./Img";
import { href } from "@/lib/paths";

export default function CTASection({
  title = "YOUR LISTENING EXPERIENCE STARTS HERE.",
  text = "Let's design an audio experience that brings every detail to life.",
}: { title?: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-cinema" aria-labelledby="cta-title">
      <div className="absolute inset-0">
        <Img name="theatre" alt="" sizes="100vw" className="h-full w-full object-cover object-[60%_40%]" />
      </div>
      <div className="relative container-cx flex min-h-[78svh] items-center py-28">
        <div className="max-w-2xl bg-cinema p-8 md:p-14" data-reveal>
          <h2 id="cta-title" className="t-display">{title}</h2>
          <p className="t-body mt-6 text-silver">{text}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <AppLink href={href("/book")} className="btn btn-primary">Book a Listening Session</AppLink>
            <AppLink href={href("/contact")} className="btn btn-secondary">Contact Our Team</AppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
