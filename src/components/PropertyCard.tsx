import Image from "next/image";
import Link from "next/link";
import { imgBlur, imgSrc } from "@/lib/images";
import { kr, type Listing } from "@/lib/content";

/**
 * Tarjeta de propiedad: foto 4:5. Hover → zoom lento 1.06 (1.2s), datos suben sobre velo oscuro, borde latón.
 */
export default function PropertyCard({
  listing,
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 85vw",
  tone = "light",
}: {
  listing: Listing;
  sizes?: string;
  tone?: "light" | "dark";
}) {
  const l = listing;
  return (
    <Link
      href={`/kjope/${l.slug}`}
      className="pcard group block focus-visible:outline-none"
      data-cursor="Se bolig"
      aria-label={`${l.adresse}, ${l.omrade} — ${kr(l.prisantydning)}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-sea">
        <Image
          src={imgSrc(l.bilder[0], 1200)}
          alt={`${l.boligtype} — ${l.adresse}, ${l.omrade}`}
          fill
          sizes={sizes}
          placeholder="blur"
          blurDataURL={imgBlur(l.bilder[0])}
          className="pcard-img object-cover"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <span className="label bg-sea/70 px-2.5 py-1.5 text-white backdrop-blur-sm">{l.status}</span>
          {l.demo && (
            <span className="label border border-white/50 px-2 py-1.5 text-[9px] text-white/90" title="Demodata — ikke en ekte annonse">
              Demo
            </span>
          )}
        </div>
        <div className="pcard-veil pointer-events-none absolute inset-0 bg-gradient-to-t from-sea/90 via-sea/45 to-sea/5" />
        <div className="absolute inset-x-0 bottom-0 overflow-hidden">
          <dl className="pcard-data grid grid-cols-3 gap-2 p-5 text-white">
            <div className="col-span-3 mb-1">
              <dt className="sr-only">Prisantydning</dt>
              <dd className="font-serif text-[1.9rem] leading-none">{kr(l.prisantydning)}</dd>
            </div>
            <div>
              <dt className="label text-white/60">BRA</dt>
              <dd className="mt-1 text-sm">{l.bra} m²</dd>
            </div>
            <div>
              <dt className="label text-white/60">Soverom</dt>
              <dd className="mt-1 text-sm">{l.soverom}</dd>
            </div>
            <div>
              <dt className="label text-white/60">Type</dt>
              <dd className="mt-1 truncate text-sm">{l.boligtype.replace(" (nybygg)", "")}</dd>
            </div>
          </dl>
        </div>
        <div className="pcard-border pointer-events-none absolute inset-0 border border-brass" />
      </div>
      <div className={`mt-4 ${tone === "dark" ? "text-white" : "text-sea"}`}>
        <p className={`label ${tone === "dark" ? "text-brass-light" : "text-brass-ink"}`}>{l.omrade}</p>
        <p className="mt-2 font-serif text-2xl leading-tight">{l.adresse}</p>
        <p className={`mt-1 text-sm ${tone === "dark" ? "text-white/60" : "text-sea/60"}`}>{l.tittel}</p>
      </div>
    </Link>
  );
}
