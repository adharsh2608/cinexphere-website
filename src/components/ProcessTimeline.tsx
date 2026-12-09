const steps = [
  { n: "01", title: "Consultation", text: "Understand your room, preferences and budget." },
  { n: "02", title: "System Design", text: "Recommend the right equipment and configuration." },
  { n: "03", title: "Professional Installation", text: "Deliver neat and tested installations." },
  { n: "04", title: "Ongoing Support", text: "Calibration, maintenance and after-sales assistance." },
];

/** Horizontal timeline on desktop, vertical on mobile. */
export default function ProcessTimeline() {
  return (
    <ol className="relative grid gap-0 md:grid-cols-4 md:gap-8">
      <span aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-charcoal md:left-0 md:right-0 md:top-[7px] md:bottom-auto md:h-px md:w-auto" />
      {steps.map((s, i) => (
        <li key={s.n} className="relative pb-12 pl-12 md:pb-0 md:pl-0 md:pt-14" data-reveal style={{ transitionDelay: `${i * 120}ms` }}>
          <span aria-hidden className="absolute left-0 top-1 h-[15px] w-[15px] rounded-full border border-white bg-cinema md:top-0" />
          <p className="t-label text-silver">Stage {s.n}</p>
          <h3 className="t-h3 mt-3">{s.title}</h3>
          <p className="mt-3 max-w-xs text-silver">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
