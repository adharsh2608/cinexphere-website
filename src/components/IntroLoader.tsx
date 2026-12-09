"use client";
import { useEffect, useRef } from "react";
import { asset } from "@/lib/paths";

/**
 * A brief branded intro on the first page of a visit: the logo and a thin
 * line that fills while fonts load, then fades away (at most about a second).
 * It is switched on by a tiny inline script in the layout only when the
 * visitor hasn't seen it this session and doesn't prefer reduced motion;
 * a CSS fail-safe hides it even if this script never runs.
 */
export const INTRO_SCRIPT = `try{if(!sessionStorage.getItem("cx-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-intro","on")}catch(e){}`;

export default function IntroLoader() {
  const line = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    if (root.getAttribute("data-intro") !== "on") return;
    try { sessionStorage.setItem("cx-intro", "1"); } catch { /* private mode */ }
    requestAnimationFrame(() => line.current?.style.setProperty("--p", "0.7"));
    let done = false;
    const finish = () => {
      if (done) return; done = true;
      line.current?.style.setProperty("--p", "1");
      window.setTimeout(() => root.setAttribute("data-intro", "out"), 260);
      window.setTimeout(() => root.removeAttribute("data-intro"), 1100);
    };
    const minShow = new Promise((r) => window.setTimeout(r, 550));
    Promise.all([document.fonts?.ready ?? Promise.resolve(), minShow]).then(finish);
    const cap = window.setTimeout(finish, 1200);
    return () => window.clearTimeout(cap);
  }, []);
  return (
    <div className="intro-cx" aria-hidden>
      <div className="intro-ui">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/brand/cinexphere-logo-primary.png")} alt="" width={180} height={37} className="h-auto w-[180px]" />
        <span ref={line} className="intro-line" />
      </div>
    </div>
  );
}
