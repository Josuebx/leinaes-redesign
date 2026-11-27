"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Galería "Til salgs nå" con scroll horizontal pinned (desktop).
 * En móvil / reduced motion: carrusel con swipe (scroll-snap).
 */
export default function HorizontalGallery({ intro, children }: { intro: ReactNode; children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const t = track.current!;
        const dist = () => Math.max(0, t.scrollWidth - window.innerWidth);
        gsap.to(t, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section ref={section} className="relative overflow-hidden bg-sea text-white lg:h-screen" aria-label="Til salgs nå">
      <div
        ref={track}
        className="no-scrollbar flex h-full snap-x snap-mandatory items-center gap-6 overflow-x-auto px-6 py-24 sm:gap-8 sm:px-10 lg:snap-none lg:gap-12 lg:overflow-visible lg:px-16 lg:py-0"
        data-lenis-prevent-touch
      >
        <div className="w-[80vw] shrink-0 snap-start sm:w-[50vw] lg:w-[32vw]">{intro}</div>
        {children}
        <div className="w-px shrink-0 lg:w-[6vw]" aria-hidden />
      </div>
    </section>
  );
}

export function GalleryItem({ children }: { children: ReactNode }) {
  return <div className="w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[26vw]">{children}</div>;
}
