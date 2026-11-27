"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

/**
 * Cursor personalizado sobre imágenes de propiedades: círculo de 72px con "Se bolig".
 * Aktiveres på elementer med data-cursor (verdien blir teksten). Kun mus/trackpad.
 */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("Se bolig");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
    let active = false;

    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      if (t && !active) {
        active = true;
        setLabel(t.dataset.cursor || "Se bolig");
        gsap.to(el, { scale: 1, opacity: 1, duration: 0.4, ease: "power3.out" });
      } else if (!t && active) {
        active = false;
        gsap.to(el, { scale: 0.2, opacity: 0, duration: 0.3, ease: "power2.in" });
      }
    };
    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0.2, opacity: 0 });
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] grid h-[72px] w-[72px] place-items-center rounded-full bg-sand/95 text-center text-[9px] font-medium uppercase tracking-[0.18em] text-sea opacity-0 shadow-[0_6px_30px_rgba(14,26,34,0.25)] backdrop-blur-sm"
    >
      <span className="leading-tight">{label}</span>
    </div>
  );
}
