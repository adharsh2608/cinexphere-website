"use client";
import { useEffect, useState } from "react";

type Item = { id: string; label: string };

/** Right-edge chapter navigation for long pages: shows where you are and jumps to a section. */
export default function ScrollProgress({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach((i) => { const el = document.getElementById(i.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="Page sections" className="scroll-progress">
      <ol>
        {items.map((i, n) => (
          <li key={i.id}>
            <a href={`#${i.id}`} aria-current={active === i.id ? "true" : undefined} className={active === i.id ? "is-active" : undefined}>
              <span className="sp-label"><span className="tabular-nums">{String(n).padStart(2, "0")}</span> {i.label}</span>
              <span aria-hidden className="sp-tick" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
