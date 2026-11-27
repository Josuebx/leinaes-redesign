"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import { NAV } from "./nav";


export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 text-white transition-[background-color,padding,backdrop-filter] duration-500 ${
          scrolled || open ? "bg-sea/92 py-3 backdrop-blur-md" : "bg-transparent py-5"
        }`}
      >
        <div className="shade-t pointer-events-none absolute inset-0 -z-10 opacity-60" />
        <div className="mx-auto flex max-w-[1680px] items-center justify-between gap-6 px-6 sm:px-10">
          <Link href="/" className="shrink-0">
            <Logo />
            <span className="sr-only"> — til forsiden</span>
          </Link>

          <nav aria-label="Hovedmeny" className="hidden xl:block">
            <ul className="flex items-center gap-9">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="link-brass label text-white/90 hover:text-white"
                    aria-current={isActive(n.href) ? "page" : undefined}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/selge#verdivurdering" className="btn btn-solid hidden px-5 py-3 sm:inline-flex">
              <span>Gratis verdivurdering</span>
              <span className="btn-arrow hidden sm:inline-block" aria-hidden />
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center xl:hidden"
              aria-expanded={open}
              aria-controls="mobilmeny"
              aria-label={open ? "Lukk meny" : "Åpne meny"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-7">
                <span
                  className={`absolute left-0 top-0 h-px w-full bg-white transition-transform duration-500 ${open ? "translate-y-1.5 rotate-45" : ""}`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px w-full bg-white transition-transform duration-500 ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobilmeny */}
      <div
        id="mobilmeny"
        className={`fixed inset-0 z-40 bg-sea text-white transition-[opacity,visibility] duration-500 xl:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobilmeny" className="flex h-full flex-col justify-center px-8">
          <ul className="space-y-3">
            {[...NAV, { href: "/meglere", label: "Meglere" }].map((n, i) => (
              <li
                key={n.href}
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
                className={`transition-[opacity,transform] duration-700 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
              >
                <Link href={n.href} className="font-serif text-5xl leading-tight" tabIndex={open ? 0 : -1}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="label mt-12 text-white/60">En del av &amp;Partners</p>
        </nav>
      </div>
    </>
  );
}
