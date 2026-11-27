"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { imgBlur, imgSrc, type ImageKey } from "@/lib/images";
import { getLenis } from "@/components/motion/SmoothScroll";

export default function Gallery({ images, alt }: { images: ImageKey[]; alt: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (open === null) return;
    getLenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      getLenis()?.start();
      document.documentElement.style.overflow = "";
    };
  }, [open, close, step]);

  // Bilder etter de tre første: to per rad; et odde siste bilde går i full bredde (21:9)
  const wide = (i: number) => i >= 3 && (images.length - 3) % 2 === 1 && i === images.length - 1;

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6">
        {images.map((key, i) => (
          <li
            key={key + i}
            className={
              i === 0
                ? "col-span-2 lg:col-span-4 lg:row-span-2"
                : i < 3
                  ? "lg:col-span-2"
                  : wide(i)
                    ? "col-span-2 lg:col-span-6"
                    : "lg:col-span-3"
            }
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="pcard group relative block h-full w-full overflow-hidden bg-sea"
              data-cursor="Forstørr"
              aria-label={`Åpne bilde ${i + 1} av ${images.length}`}
            >
              <div
                className={`relative ${
                  i === 0 ? "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[560px]" : wide(i) ? "aspect-[4/3] lg:aspect-[21/9]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={imgSrc(key, 1600)}
                  alt={`${alt} — bilde ${i + 1}`}
                  fill
                  sizes={i === 0 || wide(i) ? "(min-width:1024px) 90vw, 100vw" : "(min-width:1024px) 45vw, 50vw"}
                  placeholder="blur"
                  blurDataURL={imgBlur(key)}
                  className="pcard-img object-cover"
                />
              </div>
              <span className="pcard-border pointer-events-none absolute inset-0 border border-brass" />
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Bildegalleri"
          className="fixed inset-0 z-[80] flex flex-col bg-sea/97 text-white"
          data-lenis-prevent
        >
          <div className="flex items-center justify-between px-6 py-5 sm:px-10">
            <p className="label text-white/60">
              {open + 1} / {images.length}
            </p>
            <button type="button" onClick={close} className="label link-brass" autoFocus>
              Lukk ✕
            </button>
          </div>
          <div className="relative flex-1">
            <Image
              key={images[open]}
              src={imgSrc(images[open], 2400)}
              alt={`${alt} — bilde ${open + 1}`}
              fill
              sizes="100vw"
              placeholder="blur"
              blurDataURL={imgBlur(images[open])}
              className="object-contain px-4 sm:px-20"
            />
            <button
              type="button"
              onClick={() => step(-1)}
              className="absolute left-2 top-1/2 grid h-14 w-14 -translate-y-1/2 place-items-center rounded-full border border-white/30 hover:border-brass sm:left-6"
              aria-label="Forrige bilde"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="absolute right-2 top-1/2 grid h-14 w-14 -translate-y-1/2 place-items-center rounded-full border border-white/30 hover:border-brass sm:right-6"
              aria-label="Neste bilde"
            >
              →
            </button>
          </div>
          <div className="h-10" />
        </div>
      )}
    </>
  );
}
