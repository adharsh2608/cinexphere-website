"use client";
import { useState } from "react";
import Img from "./Img";

type Shot = { image: string; alt: string };

/** Main product photo with thumbnails to switch between views. */
export default function ProductGallery({ shots, badge }: { shots: Shot[]; badge?: string }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="zoom-wrap relative aspect-square overflow-hidden border border-charcoal page-enter">
        {shots.map((s, n) => (
          <div key={s.image} className={`absolute inset-0 transition-opacity duration-700 ${n === i ? "opacity-100" : "opacity-0"}`} aria-hidden={n !== i}>
            <Img name={s.image} alt={n === i ? s.alt : ""} priority={n === 0} sizes="(min-width:1024px) 58vw, 100vw" className="h-full w-full object-cover object-[50%_45%]" />
          </div>
        ))}
        {badge && <span className="badge absolute left-4 top-4">{badge}</span>}
        <span className="t-caption absolute bottom-4 right-4 bg-cinema/80 px-2 py-1 tabular-nums text-white" aria-hidden>{String(i + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}</span>
      </div>
      {shots.length > 1 && (
        <ul className="mt-4 grid grid-cols-4 gap-3" aria-label="Product photos">
          {shots.map((s, n) => (
            <li key={s.image}>
              <button type="button" onClick={() => setI(n)} aria-pressed={n === i} aria-label={`Show photo ${n + 1}: ${s.alt}`}
                className={`relative block aspect-[4/5] w-full overflow-hidden border transition-colors duration-300 ${n === i ? "border-white" : "border-charcoal opacity-70 hover:opacity-100"}`}>
                <Img name={s.image} alt="" sizes="160px" className="absolute inset-0 h-full w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
