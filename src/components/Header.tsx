"use client";
import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import AppLink from "./AppLink";
import Logo from "./Logo";
import SearchDialog from "./SearchDialog";
import { IconClose, IconMenu, IconSearch } from "./Icons";
import { nav, site, telHref } from "@/content/site";
import { href, normalisePath } from "@/lib/paths";

export default function Header() {
  const pathname = normalisePath(usePathname() || "/");
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!menu) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", onKey); };
  }, [menu]);

  const isActive = (p: string) => (p === "/" ? pathname === "/" : pathname === p || pathname.startsWith(p + "/"));
  const solid = scrolled || menu;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid ? "bg-cinema border-b border-charcoal" : "bg-transparent border-b border-transparent"}`}
      >
        <div className="container-cx flex h-[var(--header-h)] items-center justify-between gap-6">
          <AppLink href={href("/")} aria-label="Cinexphere home" className="flex-none py-4">
            <Logo width={168} />
          </AppLink>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-8">
              {nav.map((n) => (
                <li key={n.path}>
                  <AppLink
                    href={href(n.path)}
                    aria-current={isActive(n.path) ? "page" : undefined}
                    className={`t-label relative py-3 text-white transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-white after:transition-transform after:duration-500 ${isActive(n.path) ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`}
                  >
                    {n.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search" className="inline-flex h-11 w-11 items-center justify-center text-white">
              <IconSearch />
            </button>
            <AppLink href={href("/book")} className="btn btn-primary btn-sm hidden sm:inline-flex">Book a Listening Session</AppLink>
            <button
              type="button" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-controls="mobile-menu"
              aria-label={menu ? "Close menu" : "Open menu"} className="inline-flex h-11 w-11 items-center justify-center text-white xl:hidden"
            >
              {menu ? <IconClose size={24} /> : <IconMenu />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu" hidden={!menu}
        className="fixed inset-0 z-40 overflow-y-auto bg-cinema pt-[var(--header-h)] xl:hidden page-enter"
      >
        <nav aria-label="Mobile" className="container-cx flex min-h-full flex-col pb-10 pt-8">
          <ul className="border-t border-charcoal">
            {nav.map((n) => (
              <li key={n.path} className="border-b border-charcoal">
                <AppLink href={href(n.path)} onClick={() => setMenu(false)} aria-current={isActive(n.path) ? "page" : undefined} className="flex items-center justify-between py-5 font-heading text-2xl tracking-[0.02em]">
                  {n.label}
                  <span className={`h-px w-8 bg-white ${isActive(n.path) ? "" : "invisible"}`} aria-hidden />
                </AppLink>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3">
            <AppLink href={href("/book")} onClick={() => setMenu(false)} className="btn btn-primary w-full">Book a Listening Session</AppLink>
            {site.contact.phone && <a href={telHref(site.contact.phone)} className="btn btn-secondary w-full">Call {site.contact.phone}</a>}
          </div>
          <p className="mt-auto pt-12 t-label text-silver">{site.tagline}</p>
        </nav>
      </div>

      <SearchDialog open={searchOpen} onClose={closeSearch} />
    </>
  );
}
