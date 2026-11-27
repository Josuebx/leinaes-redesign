import Image from "next/image";
import Link from "next/link";
import KystIcon from "@/components/icons/Kyst";
import { TextLink } from "@/components/ui/Button";
import { initials, listingsByMegler, tel, type Megler } from "@/lib/content";

/** Portrett — bruker monogram til ekte foto er lagt inn (/public/meglere/<slug>.jpg). */
export function Portrait({ megler, className = "" }: { megler: Megler; className?: string }) {
  if (megler.bilde)
    return (
      <div className={`relative aspect-[4/5] overflow-hidden bg-sand-2 ${className}`}>
        <Image src={megler.bilde} alt={`Portrett av ${megler.navn}`} fill sizes="(min-width:1024px) 22vw, 45vw" className="object-cover" />
      </div>
    );
  return (
    <div
      className={`relative grid aspect-[4/5] place-items-center overflow-hidden bg-sea text-white ${className}`}
      role="img"
      aria-label={`${megler.navn} — portrett kommer`}
    >
      <svg className="absolute inset-0 h-full w-full text-brass/25" viewBox="0 0 400 500" preserveAspectRatio="none" aria-hidden>
        <path d="M0 360 C80 340 120 380 200 360 S320 340 400 360" fill="none" stroke="currentColor" />
        <path d="M0 390 C80 370 120 410 200 390 S320 370 400 390" fill="none" stroke="currentColor" />
        <path d="M0 420 C80 400 120 440 200 420 S320 400 400 420" fill="none" stroke="currentColor" />
      </svg>
      <span className="relative grid h-32 w-32 place-items-center rounded-full border border-brass/60 font-serif text-5xl">
        {initials(megler.navn)}
      </span>
    </div>
  );
}

export function MeglerCard({ megler }: { megler: Megler }) {
  const count = listingsByMegler(megler.slug).length;
  return (
    <article className="group" data-kyst-hover>
      <Portrait megler={megler} />
      <h3 className="mt-5 font-serif text-[1.75rem] leading-tight">{megler.navn}</h3>
      <p className="label mt-2 text-brass-ink">{megler.tittel}</p>
      <ul className="mt-5 space-y-2 text-sm">
        <li className="flex items-center gap-3">
          <KystIcon name="telefon" size={30} className="text-sea/70" />
          <TextLink href={tel(megler.telefon)}>{megler.telefon}</TextLink>
        </li>
        {megler.epost && (
          <li className="pl-[42px]">
            <TextLink href={`mailto:${megler.epost}`}>{megler.epost}</TextLink>
          </li>
        )}
      </ul>
      <Link
        href={`/kjope?megler=${megler.slug}`}
        className="link-brass label mt-6 inline-block text-sea"
      >
        {count > 0 ? `Se eiendommer (${count})` : "Se eiendommer"} →
      </Link>
    </article>
  );
}
