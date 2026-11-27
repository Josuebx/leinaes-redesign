import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Headline from "@/components/motion/Headline";
import Lines from "@/components/motion/Lines";
import KystIcon from "@/components/icons/Kyst";
import PropertyCard from "@/components/PropertyCard";
import { Portrait } from "@/components/Megler";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import Gallery from "./Gallery";
import { datoLang, firma, getListing, getMegler, kr, listings, tel } from "@/lib/content";
import { imgSrc } from "@/lib/images";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return listings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const l = getListing(slug);
  if (!l) return {};
  return {
    title: `${l.adresse}, ${l.omrade} — ${l.boligtype}`,
    description: `${l.tittel}. ${l.boligtype} i ${l.omrade}, ${l.bra} m², ${l.soverom} soverom. Prisantydning ${kr(l.prisantydning)}.`,
    alternates: { canonical: `/kjope/${l.slug}` },
    openGraph: { images: [{ url: imgSrc(l.bilder[0], 1200) }] },
  };
}

export default async function ListingPage({ params }: Params) {
  const { slug } = await params;
  const l = getListing(slug);
  if (!l) notFound();
  const m = getMegler(l.megler);
  const totalpris = l.prisantydning + l.omkostninger;
  const related = listings.filter((x) => x.slug !== l.slug && x.kategorier.some((k) => l.kategorier.includes(k))).slice(0, 3);

  const info: [string, string | null][] = [
    ["Prisantydning", kr(l.prisantydning)],
    ["Omkostninger", kr(l.omkostninger)],
    ["Totalpris", kr(totalpris)],
    ["Felleskost/mnd.", l.felleskost ? kr(l.felleskost) : null],
    ["Kommunale avg.", l.kommunaleAvg ? `${kr(l.kommunaleAvg)} per år` : null],
    ["Boligtype", l.boligtype],
    ["Eieform", l.eieform],
    ["Soverom", String(l.soverom)],
    ["Rom", String(l.rom)],
    ["Bruksareal (BRA)", `${l.bra} m²`],
    ["Tomteareal", l.tomt ? `${l.tomt.toLocaleString("nb-NO")} m²` : null],
    ["Byggeår", String(l.byggear)],
    ["Energimerking", l.energimerking],
  ];

  const kontaktHref = m?.epost
    ? `mailto:${m.epost}?subject=${encodeURIComponent(`Visning: ${l.adresse}`)}`
    : `mailto:${firma.epost}?subject=${encodeURIComponent(`Visning: ${l.adresse}`)}`;

  const ld = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: `${l.adresse}, ${l.omrade}`,
    description: l.tittel,
    image: l.bilder.map((b) => imgSrc(b, 1600)),
    offers: { "@type": "Offer", price: l.prisantydning, priceCurrency: "NOK" },
    address: { "@type": "PostalAddress", streetAddress: l.adresse, addressLocality: l.omrade, addressCountry: "NO" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero image={l.bilder[0]} alt={`${l.boligtype} i ${l.omrade}`} label={`${l.omrade} · ${l.boligtype}`} title={l.adresse} intro={l.tittel}>
        <ButtonLink href="#visning">Visning</ButtonLink>
        <ButtonLink href={l.finn}>Se annonse på FINN</ButtonLink>
      </PageHero>

      {/* Nøkkeltall */}
      <section className="border-b border-sea/10 bg-sand">
        <div className="mx-auto grid max-w-[1680px] grid-cols-2 gap-px px-6 sm:px-10 lg:grid-cols-4">
          {[
            ["Prisantydning", kr(l.prisantydning)],
            ["Totalpris", kr(totalpris)],
            ["BRA", `${l.bra} m²`],
            ["Soverom", String(l.soverom)],
          ].map(([k, v]) => (
            <div key={k} className="py-8 pr-6">
              <p className="label text-sea/50">{k}</p>
              <p className="mt-2 font-serif text-3xl sm:text-4xl">{v}</p>
            </div>
          ))}
        </div>
      </section>

      {l.demo && (
        <div className="mx-auto max-w-[1680px] px-6 pt-10 sm:px-10">
          <p role="note" className="flex items-start gap-4 border border-brass/40 bg-brass/10 px-5 py-4 text-sm text-sea/80">
            <span className="label shrink-0 pt-0.5 text-brass-ink">Demo</span>
            Dette er en fiktiv eiendom laget for å vise malen for eiendomsvisning. Adresse, pris og tekst er ikke ekte.
          </p>
        </div>
      )}

      {/* Galleri */}
      <section aria-labelledby="galleri" className="mx-auto max-w-[1680px] px-6 py-20 sm:px-10 lg:py-28">
        <h2 id="galleri" className="label mb-8 text-brass-ink">
          Galleri
        </h2>
        <Gallery images={l.bilder} alt={`${l.adresse}, ${l.omrade}`} />
      </section>

      {/* Beskrivelse + nøkkelinfo */}
      <section className="mx-auto grid max-w-[1680px] gap-20 px-6 pb-28 sm:px-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Lines lines={["Beskrivelse"]} lineClassName="label text-brass-ink" />
          <Headline className="h-md mt-6 max-w-[20ch]">{l.tittel}</Headline>
          <div className="mt-10 max-w-2xl space-y-6 text-lg leading-relaxed text-sea/75">
            {l.beskrivelse.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <ul className="mt-12 flex flex-wrap gap-2">
            {l.fasiliteter.map((f) => (
              <li key={f} className="label border border-sea/20 px-3 py-2 text-sea/75">
                {f}
              </li>
            ))}
          </ul>
        </div>
        <aside className="lg:col-span-4 lg:col-start-9" aria-labelledby="nokkelinfo">
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-4" data-kyst-hover>
              <KystIcon name="nokkel" size={44} className="text-brass" />
              <h2 id="nokkelinfo" className="label text-sea">
                Nøkkelinfo
              </h2>
            </div>
            <dl className="mt-6 divide-y divide-sea/10 border-y border-sea/10">
              {info
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 py-3.5 text-sm">
                    <dt className="text-sea/55">{k}</dt>
                    <dd className={`text-right ${k === "Totalpris" ? "font-medium" : ""}`}>{v}</dd>
                  </div>
                ))}
            </dl>
            <div className="mt-8">
              <ButtonLink href={l.finn} variant="brass" className="w-full justify-between">
                Se annonse på FINN
              </ButtonLink>
            </div>
          </div>
        </aside>
      </section>

      {/* Visning + megler */}
      <section id="visning" className="scroll-mt-24 bg-sea text-white">
        <div className="mx-auto grid max-w-[1680px] gap-20 px-6 py-28 sm:px-10 lg:grid-cols-12 lg:py-36">
          <div className="lg:col-span-6">
            <Lines lines={["Visning"]} lineClassName="label text-brass-light" />
            <Headline className="h-lg mt-6">Kom og se.</Headline>
            <ul className="mt-12 border-t border-white/15">
              {l.visninger.map((v) => (
                <li key={v.dato + v.fra} className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/15 py-6" data-kyst-hover>
                  <span className="flex items-center gap-4">
                    <KystIcon name="kompass" size={36} className="text-brass-light" />
                    <span className="font-serif text-3xl first-letter:uppercase">{datoLang(v.dato)}</span>
                  </span>
                  <span className="label text-white/70">
                    kl. {v.fra} – {v.til}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/55">
              Alle visninger har påmelding. Ønsker du privatvisning? Ta kontakt med megler.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={kontaktHref}>Meld deg på visning</ButtonLink>
              <ButtonLink href={l.finn} variant="light">
                Se annonse på FINN
              </ButtonLink>
            </div>
          </div>

          {m && (
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="label text-brass-light">Megler for dette salget</p>
              <div className="mt-8 grid grid-cols-[120px_1fr] gap-6 sm:grid-cols-[160px_1fr]" data-kyst-hover>
                <Portrait megler={m} />
                <div className="flex flex-col justify-end">
                  <p className="font-serif text-3xl leading-tight">{m.navn}</p>
                  <p className="label mt-2 text-[9.5px] text-white/55">{m.tittel}</p>
                  <ul className="mt-6 space-y-2 text-sm">
                    <li className="flex items-center gap-3">
                      <KystIcon name="telefon" size={28} className="text-brass-light" />
                      <TextLink href={tel(m.telefon)}>{m.telefon}</TextLink>
                    </li>
                    {m.epost && (
                      <li className="pl-10">
                        <TextLink href={`mailto:${m.epost}`}>{m.epost}</TextLink>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
              <TextLink href={`/kjope?megler=${m.slug}`} className="label mt-10 text-white">
                Flere eiendommer fra {m.navn.split(" ")[0]}
              </TextLink>
            </div>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-[1680px] px-6 py-28 sm:px-10 lg:py-36">
          <div className="flex items-end justify-between gap-6">
            <Headline className="h-md">Kanskje også interessant</Headline>
            <TextLink href="/kjope" className="label hidden sm:inline-block">
              Alle eiendommer
            </TextLink>
          </div>
          <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <PropertyCard listing={r} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
