"use client";
/** Skip link that works with and without a <base> tag (preview build). */
export default function SkipLink() {
  return (
    <a
      href="#main"
      onClick={(e) => {
        e.preventDefault();
        const m = document.getElementById("main");
        if (m) { m.setAttribute("tabindex", "-1"); m.focus(); m.scrollIntoView(); }
      }}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-3 focus:text-cinema"
    >
      Skip to content
    </a>
  );
}
