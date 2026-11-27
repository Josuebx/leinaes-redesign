"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Start ved lasting (hero) i stedet for ved scroll */
  immediate?: boolean;
  id?: string;
};

/**
 * Titulares: fade-up mientras el tracking se cierra de 0.2em a 0 — como créditos de película. 900 ms.
 *
 * Teksten deles i linjer (SplitText) ved endelig layout, og hver linje får white-space: nowrap
 * under animasjonen. Slik endrer ikke den bredere trackingen linjeskiftene eller høyden —
 * ingen layout-hopp, og ScrollTrigger-posisjonene under forblir korrekte.
 */
export default function Headline({ as: Tag = "h2", children, className = "", delay = 0, immediate, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(el, { opacity: 1 });
        return;
      }
      let tween: gsap.core.Tween | undefined;
      let split: SplitText | undefined;
      let played = false;

      const run = () => {
        split = SplitText.create(el, {
          type: "lines",
          linesClass: "hl-line",
          autoSplit: true,
          aria: "auto",
          onSplit(self) {
            gsap.set(el, { opacity: 1 });
            gsap.set(self.lines, { whiteSpace: "nowrap" });
            if (played) return; // ved resize etter animasjonen: ikke spill på nytt
            tween?.kill();
            tween = gsap.fromTo(
              self.lines,
              { opacity: 0, y: 28, letterSpacing: "0.2em" },
              {
                opacity: 1,
                y: 0,
                letterSpacing: "0em",
                duration: 0.9,
                delay,
                stagger: 0.08,
                ease: "power3.out",
                scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
                onComplete: () => {
                  played = true;
                },
              },
            );
            return tween;
          },
        });
      };

      // Del først når fontene er lastet, ellers blir linjene feil
      if (document.fonts?.status === "loaded") run();
      else document.fonts.ready.then(run);

      return () => {
        tween?.kill();
        split?.revert();
      };
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} data-anim="headline" id={id} className={`display ${className}`}>
      {children}
    </Tag>
  );
}
