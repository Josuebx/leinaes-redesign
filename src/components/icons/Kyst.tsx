"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * KYST — eget ikonsett for Leinæs & Partners.
 * Hairline 1px, nautisk motiv, hvert ikon i en tynn sirkel.
 * Hover-animasjonen trigges av nærmeste [data-kyst-hover] (f.eks. et kort) eller selve ikonet.
 *
 *  kompass  – nålen spinner og finner nord
 *  bolge    – bølgen ripler (morph av path)
 *  fyr      – fyret sender ut et lysblink
 *  nokkel   – nøkkelen vris 30°
 *  hytte    – røyk stiger fra pipa
 *  bat      – båten gynger
 *  kart     – kartnålen faller ned på plass
 *  telefon  – telefonen ringer
 */
export type KystName = "kompass" | "bolge" | "fyr" | "nokkel" | "hytte" | "bat" | "kart" | "telefon";

const WAVE_A1 = "M11 21 C14 17.5 18 17.5 21 21 C24 24.5 28 24.5 31 21 C33 18.8 35 18.8 37 20.5";
const WAVE_B1 = "M11 21 C14 24.5 18 24.5 21 21 C24 17.5 28 17.5 31 21 C33 23.2 35 23.2 37 21.5";
const WAVE_A2 = "M11 27.5 C14 24 18 24 21 27.5 C24 31 28 31 31 27.5 C33 25.3 35 25.3 37 27";
const WAVE_B2 = "M11 27.5 C14 31 18 31 21 27.5 C24 24 28 24 31 27.5 C33 29.7 35 29.7 37 28";

function Glyph({ name }: { name: KystName }) {
  switch (name) {
    case "kompass":
      return (
        <g>
          <circle cx="24" cy="24" r="12" />
          <path d="M24 10.5 V12.5 M24 35.5 V37.5 M10.5 24 H12.5 M35.5 24 H37.5" />
          <g data-k="needle">
            <path d="M24 14.5 L26.6 24 L21.4 24 Z" fill="currentColor" fillOpacity="0.9" />
            <path d="M24 33.5 L26.6 24 L21.4 24 Z" />
          </g>
          <circle cx="24" cy="24" r="0.9" fill="currentColor" />
        </g>
      );
    case "bolge":
      return (
        <g>
          <path data-k="w1" d={WAVE_A1} />
          <path data-k="w2" d={WAVE_A2} />
        </g>
      );
    case "fyr":
      return (
        <g>
          <path data-k="beamL" d="M22.3 17.8 L10.5 14.5 L10.5 21.5 Z" fill="currentColor" stroke="none" opacity="0" />
          <path data-k="beamR" d="M25.7 17.8 L37.5 14.5 L37.5 21.5 Z" fill="currentColor" stroke="none" opacity="0" />
          <path d="M21.2 15.8 L24 12.8 L26.8 15.8 Z" />
          <rect x="21.6" y="15.8" width="4.8" height="4" />
          <circle data-k="lamp" cx="24" cy="17.8" r="1" fill="currentColor" fillOpacity="0.15" />
          <path d="M21.9 19.8 L20.6 34.5 H27.4 L26.1 19.8" />
          <path d="M21.3 25.5 H26.7 M20.9 30 H27.1" />
          <path d="M16 34.5 H32" />
        </g>
      );
    case "nokkel":
      return (
        <g data-k="key">
          <circle cx="17" cy="24" r="4.6" />
          <circle cx="17" cy="24" r="1.4" />
          <path d="M21.6 24 H35 M31 24 V27.6 M34 24 V26.6" />
        </g>
      );
    case "hytte":
      return (
        <g>
          <path data-k="smoke" d="M29.6 14.6 C28.6 13.2 30.6 12.2 29.6 10.6 C28.8 9.4 30.2 8.6 29.8 7.6" opacity="0" />
          <path d="M13.5 25 L24 16 L34.5 25" />
          <path d="M28.6 19.6 V15.8 H30.8 V21.5" />
          <path d="M16.5 23 V33.5 H31.5 V23" />
          <path d="M21.8 33.5 V27.8 H26.2 V33.5" />
          <rect data-k="window" x="27.5" y="26" width="2.4" height="2.4" fill="currentColor" fillOpacity="0" />
          <path d="M11.5 33.5 H36.5" />
        </g>
      );
    case "bat":
      return (
        <g>
          <g data-k="boat">
            <path d="M24 28.5 V12.5" />
            <path d="M24.8 14 L32.5 27 H24.8" />
            <path d="M23.2 16 L16.5 27 H23.2" />
            <path d="M14.5 28.5 H33.5 L30.8 32.5 H17.2 Z" />
          </g>
          <path d="M12 35.5 C14.5 34.3 17 34.3 19.5 35.5 C22 36.7 24.5 36.7 27 35.5 C29.5 34.3 32 34.3 34.5 35.5" />
        </g>
      );
    case "kart":
      return (
        <g>
          <path d="M13.5 17 L20 15 L28 17.5 L34.5 15.5 V32 L28 34 L20 31.5 L13.5 33.5 Z" />
          <path d="M20 15 V31.5 M28 17.5 V34" />
          <g data-k="pin">
            <path
              d="M24 27.5 C24 27.5 20.6 23.6 20.6 21.4 A3.4 3.4 0 0 1 27.4 21.4 C27.4 23.6 24 27.5 24 27.5 Z"
              fill="var(--color-sand, #ede6da)"
            />
            <circle cx="24" cy="21.4" r="1" fill="currentColor" />
          </g>
        </g>
      );
    case "telefon":
      return (
        <g>
          <g data-k="handset">
            <path d="M18.2 14.6 L21.2 14.1 L23.2 19 L21.3 20.6 C22.3 23.5 24.6 25.8 27.5 26.8 L29.1 24.9 L34 26.9 L33.5 29.9 C33.1 31.9 31.1 33.1 29.1 32.6 C21.6 30.6 17.5 26.5 15.6 19 C15.1 17 16.3 15 18.2 14.6 Z" />
          </g>
          <path data-k="ring1" d="M27 14.5 A6 6 0 0 1 33.5 21" opacity="0" />
          <path data-k="ring2" d="M27 11 A9.5 9.5 0 0 1 37 21" opacity="0" />
        </g>
      );
  }
}

function animate(name: KystName, svg: SVGSVGElement, enter: boolean) {
  const q = (k: string) => svg.querySelector(`[data-k="${k}"]`);
  gsap.to(svg.querySelector("[data-k='ring']"), { attr: { "stroke-opacity": enter ? 1 : 0.55 }, duration: 0.4 });
  if (!enter) {
    if (name === "nokkel") gsap.to(q("key"), { rotation: 0, svgOrigin: "24 24", duration: 0.6, ease: "power3.out" });
    if (name === "hytte") gsap.to(q("window"), { attr: { "fill-opacity": 0 }, duration: 0.5 });
    return;
  }
  switch (name) {
    case "kompass":
      gsap.fromTo(
        q("needle"),
        { rotation: 0 },
        { rotation: 360, svgOrigin: "24 24", duration: 1.6, ease: "elastic.out(1, 0.45)", overwrite: true },
      );
      break;
    case "bolge":
      gsap
        .timeline({ overwrite: true })
        .to(q("w1"), { attr: { d: WAVE_B1 }, duration: 0.32, ease: "sine.inOut", yoyo: true, repeat: 3 }, 0)
        .to(q("w2"), { attr: { d: WAVE_B2 }, duration: 0.32, ease: "sine.inOut", yoyo: true, repeat: 3 }, 0.12);
      break;
    case "fyr":
      gsap
        .timeline({ overwrite: true })
        .fromTo([q("beamL"), q("beamR")], { opacity: 0 }, { opacity: 0.55, duration: 0.18, ease: "power2.out" })
        .to(q("lamp"), { attr: { "fill-opacity": 1 }, duration: 0.18 }, 0)
        .to([q("beamL"), q("beamR")], { opacity: 0, duration: 0.6, ease: "power2.in" }, 0.3)
        .to(q("lamp"), { attr: { "fill-opacity": 0.15 }, duration: 0.6 }, 0.3)
        .to([q("beamL"), q("beamR")], { opacity: 0.4, duration: 0.15 }, 0.95)
        .to([q("beamL"), q("beamR")], { opacity: 0, duration: 0.5 }, 1.15);
      break;
    case "nokkel":
      gsap.to(q("key"), { rotation: 30, svgOrigin: "24 24", duration: 0.7, ease: "back.out(2)" });
      break;
    case "hytte":
      gsap.fromTo(q("smoke"), { opacity: 0, y: 3 }, { opacity: 0.9, y: -2, duration: 0.9, ease: "sine.out", yoyo: true, repeat: 1 });
      gsap.to(q("window"), { attr: { "fill-opacity": 0.9 }, duration: 0.5, delay: 0.15 });
      break;
    case "bat":
      gsap
        .timeline({ overwrite: true })
        .to(q("boat"), { rotation: -7, svgOrigin: "24 32", duration: 0.35, ease: "sine.out" })
        .to(q("boat"), { rotation: 5, svgOrigin: "24 32", duration: 0.5, ease: "sine.inOut" })
        .to(q("boat"), { rotation: -2, svgOrigin: "24 32", duration: 0.45, ease: "sine.inOut" })
        .to(q("boat"), { rotation: 0, svgOrigin: "24 32", duration: 0.4, ease: "sine.out" });
      break;
    case "kart":
      gsap.fromTo(q("pin"), { y: -7, opacity: 0.2 }, { y: 0, opacity: 1, duration: 0.8, ease: "bounce.out", overwrite: true });
      break;
    case "telefon":
      gsap
        .timeline({ overwrite: true })
        .to(q("handset"), {
          keyframes: { rotation: [0, -12, 10, -8, 6, 0] },
          svgOrigin: "24 24",
          duration: 0.7,
          ease: "none",
        })
        .fromTo(q("ring1"), { opacity: 0 }, { opacity: 1, duration: 0.15, yoyo: true, repeat: 3 }, 0)
        .fromTo(q("ring2"), { opacity: 0 }, { opacity: 1, duration: 0.15, yoyo: true, repeat: 3 }, 0.1);
      break;
  }
}

export default function KystIcon({
  name,
  size = 48,
  className = "",
  title,
}: {
  name: KystName;
  size?: number;
  className?: string;
  title?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const trigger: Element = svg.closest("[data-kyst-hover]") ?? svg;
    const on = () => animate(name, svg, true);
    const off = () => animate(name, svg, false);
    trigger.addEventListener("mouseenter", on);
    trigger.addEventListener("mouseleave", off);
    trigger.addEventListener("focusin", on);
    return () => {
      trigger.removeEventListener("mouseenter", on);
      trigger.removeEventListener("mouseleave", off);
      trigger.removeEventListener("focusin", on);
    };
  }, [name]);

  return (
    <svg
      ref={ref}
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`kyst shrink-0 ${className}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <circle data-k="ring" cx="24" cy="24" r="23" strokeOpacity="0.55" />
      <Glyph name={name} />
    </svg>
  );
}
