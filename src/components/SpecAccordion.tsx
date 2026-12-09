import type { Spec } from "@/content/products";

type Group = { name: string; specs: Spec[] };

/**
 * Numbered, expandable specification panels. Built on <details>, so it works
 * without JavaScript and with keyboards and screen readers; the shared `name`
 * keeps one panel open at a time in browsers that support it.
 */
export default function SpecAccordion({ groups, caption }: { groups: Group[]; caption: string }) {
  return (
    <div className="spec-groups border-b border-charcoal">
      {groups.map((g, i) => (
        <details key={g.name} name="specs" open={i === 0} className="spec-group border-t border-charcoal">
          <summary className="spec-summary flex cursor-pointer list-none items-center justify-between gap-6 py-6">
            <span className="flex items-baseline gap-5">
              <span className="t-caption tabular-nums text-silver">{String(i + 1).padStart(2, "0")}</span>
              <span className="t-h3">{g.name}</span>
            </span>
            <span aria-hidden className="spec-toggle relative block h-4 w-4 shrink-0" />
          </summary>
          <dl className="spec-panel pb-8" aria-label={`${caption}: ${g.name}`}>
            {g.specs.map((s) => (
              <div key={s.label} className="grid gap-1 border-t border-charcoal/60 py-4 sm:grid-cols-2 sm:gap-6">
                <dt className="text-silver">{s.label}</dt>
                <dd>{s.value ?? <span className="text-silver">To be confirmed</span>}</dd>
              </div>
            ))}
          </dl>
        </details>
      ))}
    </div>
  );
}
