"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { imgBlur, imgSrc, type ImageKey } from "@/lib/images";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  image: ImageKey;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Mørk gradient nederst for lesbar tekst */
  shade?: boolean;
  children?: React.ReactNode;
  /** Kun parallax (ingen clip-reveal) — brukes på hero for rask LCP */
  parallaxOnly?: boolean;
};

/**
 * Imágenes: reveal con clip-path (inset 100% → 0) y escala 1.15 → 1 sincronizada con el scroll (parallax).
 */
export default function RevealImage({
  image,
  alt,
  className = "",
  sizes = "100vw",
  priority,
  shade,
  children,
  parallaxOnly,
}: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const w = wrap.current;
      const i = inner.current;
      if (!w || !i) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(w, { clipPath: "inset(0% 0 0 0)" });
        return;
      }
      if (!parallaxOnly) {
        gsap.fromTo(
          w,
          { clipPath: "inset(100% 0 0 0)" },
          {
            clipPath: "inset(0% 0 0 0)",
            ease: "none",
            scrollTrigger: { trigger: w, start: "top 95%", end: "top 35%", scrub: 0.6 },
          },
        );
      }
      gsap.fromTo(
        i,
        { scale: 1.15 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: w,
            start: parallaxOnly ? "top top" : "top bottom",
            end: parallaxOnly ? "bottom top" : "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} data-anim={parallaxOnly ? undefined : "reveal"} className={`${/\babsolute\b/.test(className) ? "" : "relative"} overflow-hidden ${className}`}>
      <div ref={inner} className="absolute inset-0 will-change-transform">
        <Image
          src={imgSrc(image)}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          blurDataURL={imgBlur(image)}
          className="object-cover"
        />
      </div>
      {shade && <div className="shade-b pointer-events-none absolute inset-0" />}
      {children}
    </div>
  );
}
