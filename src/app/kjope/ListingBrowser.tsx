"use client";

import { useMemo, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PropertyCard from "@/components/PropertyCard";
import { KATEGORIER, getMegler, type Kategori, type Listing } from "@/lib/content";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Sort = "nyeste" | "pris-lav" | "pris-hoy" | "storst";
const SORTS: { key: Sort; label: string }[] = [
  { key: "nyeste", label: "Nyeste" },
  { key: "pris-lav", label: "Pris: lav–høy" },
  { key: "pris-hoy", label: "Pris: høy–lav" },
  { key: "storst", label: "Størst først" },
];

export default function ListingBrowser({ listings }: { listings: Listing[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const grid = useRef<HTMLUListElement>(null);

  const filter = (params.get("filter") as Kategori | null) ?? null;
  const megler = params.get("megler");
  const sort = (params.get("sort") as Sort | null) ?? "nyeste";
  const meglerObj = megler ? getMegler(megler) : undefined;

  const set = (key: string, value: string | null) => {
    const p = new URLSearchParams(params.toString());
    if (value) p.set(key, value);
    else p.delete(key);
    const qs = p.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const result = useMemo(() => {
    let r = listings.filter((l) => (!filter || l.kategorier.includes(filter)) && (!megler || l.megler === megler));
    if (sort === "pris-lav") r = [...r].sort((a, b) => a.prisantydning - b.prisantydning);
    if (sort === "pris-hoy") r = [...r].sort((a, b) => b.prisantydning - a.prisantydning);
    if (sort === "storst") r = [...r].sort((a, b) => b.bra - a.bra);
    return r;
  }, [listings, filter, megler, sort]);

  const counts = useMemo(() => {
    const base = listings.filter((l) => !megler || l.megler === megler);
    return Object.fromEntries(KATEGORIER.map((k) => [k.key, base.filter((l) => l.kategorier.includes(k.key)).length])) as Record<
      Kategori,
      number
    >;
  }, [listings, megler]);

  useGSAP(
    () => {
      const items = grid.current?.querySelectorAll("li");
      if (!items?.length) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(items, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, ease: "power3.out" });
      ScrollTrigger.refresh();
    },
    { dependencies: [filter, megler, sort], scope: grid },
  );

  const chip = (active: boolean) =>
    `label inline-flex items-center gap-2 border px-4 py-3 transition-colors duration-300 ${
      active ? "border-sea bg-sea text-sand" : "border-sea/20 text-sea hover:border-brass"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-sea/15 pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filtrer eiendommer" className="flex flex-wrap gap-2">
          <button type="button" className={chip(!filter)} aria-pressed={!filter} onClick={() => set("filter", null)}>
            Alle
          </button>
          {KATEGORIER.map((k) => (
            <button
              key={k.key}
              type="button"
              className={chip(filter === k.key)}
              aria-pressed={filter === k.key}
              onClick={() => set("filter", filter === k.key ? null : k.key)}
            >
              {k.label}
              <span className="opacity-50">{counts[k.key]}</span>
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3">
          <span className="label text-sea/55">Sorter</span>
          <select
            value={sort}
            onChange={(e) => set("sort", e.target.value === "nyeste" ? null : e.target.value)}
            className="label cursor-pointer border-b border-sea/25 bg-transparent py-2 pr-2 text-sea focus:border-brass focus:outline-none"
          >
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4" aria-live="polite">
        <p className="label text-sea/55">
          {result.length} {result.length === 1 ? "eiendom" : "eiendommer"}
        </p>
        {meglerObj && (
          <button type="button" onClick={() => set("megler", null)} className="label inline-flex items-center gap-2 bg-brass/15 px-3 py-2 text-sea">
            Megler: {meglerObj.navn} <span aria-hidden>×</span>
            <span className="sr-only">Fjern meglerfilter</span>
          </button>
        )}
      </div>

      {result.length ? (
        <ul ref={grid} className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {result.map((l) => (
            <li key={l.slug}>
              <PropertyCard listing={l} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="py-32 text-center">
          <p className="display h-md">Ingen treff akkurat nå.</p>
          <p className="mt-4 text-sea/60">Nye eiendommer kommer stadig — ta kontakt, så varsler vi deg.</p>
          <button type="button" className="btn btn-brass mt-10" onClick={() => router.replace(pathname, { scroll: false })}>
            <span>Vis alle</span>
            <span className="btn-arrow" aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
