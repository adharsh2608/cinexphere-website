"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { search } from "@/lib/search";
import { href } from "@/lib/paths";
import AppLink from "./AppLink";
import { IconClose, IconSearch, IconArrow } from "./Icons";

const suggestions = ["Home theatre", "Stereo", "Installation", "Subwoofers", "Consultancy"];

export default function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const results = useMemo(() => search(q).slice(0, 8), [q]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => input.current?.focus(), 30);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { clearTimeout(t); document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose]);

  if (!open) return null;
  const toHref = (path: string) => {
    const [p, qs] = path.split("?");
    return qs ? href(p, Object.fromEntries(new URLSearchParams(qs))) : href(p);
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Search Cinexphere" className="fixed inset-0 z-[60] bg-cinema page-enter overflow-y-auto">
      <div className="container-cx pt-6">
        <div className="flex justify-end">
          <button type="button" onClick={onClose} className="inline-flex h-11 w-11 items-center justify-center" aria-label="Close search"><IconClose size={24} /></button>
        </div>
        <div className="mx-auto mt-[8vh] max-w-3xl">
          <label htmlFor="site-search" className="t-label text-silver">Search products, services and pages</label>
          <div className="mt-4 flex items-center gap-4 border-b border-charcoal pb-4 focus-within:border-white">
            <IconSearch size={26} className="text-silver" />
            <input
              ref={input} id="site-search" type="search" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="What are you looking for?" autoComplete="off"
              className="w-full bg-transparent font-heading text-2xl tracking-[0.02em] text-white placeholder:text-silver focus:outline-none md:text-[28px]"
            />
          </div>
          {!q && (
            <div className="mt-8 flex flex-wrap gap-3">
              {suggestions.map((s) => (
                <button key={s} type="button" className="chip" onClick={() => setQ(s)}>{s}</button>
              ))}
            </div>
          )}
          {q && (
            <div className="mt-8" aria-live="polite">
              {results.length ? (
                <ul className="divide-y divide-charcoal border-y border-charcoal">
                  {results.map((r) => (
                    <li key={r.path + r.title}>
                      <AppLink href={toHref(r.path)} onClick={onClose} className="group flex items-center justify-between gap-6 py-5">
                        <span>
                          <span className="block text-lg text-white">{r.title}</span>
                          <span className="t-caption">{r.kind}</span>
                        </span>
                        <IconArrow className="flex-none text-silver transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white" />
                      </AppLink>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-silver">No results for “{q}”. Try a product type or service, or <AppLink href={href("/contact")} onClick={onClose} className="link-cx">ask our team</AppLink>.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
