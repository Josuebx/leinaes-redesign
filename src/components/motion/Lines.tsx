"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  /** Forsinkelse slik at linjene kommer etter bildet */
  delay?: number;
  immediate?: boolean;
  as?: "div" | "figcaption" | "p";
};

/**
 * Pies de foto y etiquetas: aparecen línea por línea después de la imagen.
 */
export default function Lines({ lines, className = "", lineClassName = "", delay = 0.35, immediate, as = "div" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const items = ref.current?.querySelectorAll<HTMLElement>("[data-anim='line']");
      if (!items?.length) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(items, { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        items,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.14,
          delay,
          scrollTrigger: immediate ? undefined : { trigger: ref.current, start: "top 92%", once: true },
        },
      );
    },
    { scope: ref },
  );

  const Tag = as;
  return (
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} data-anim="line" className={`block ${lineClassName}`}>
          {l}
        </span>
      ))}
    </Tag>
  );
}
