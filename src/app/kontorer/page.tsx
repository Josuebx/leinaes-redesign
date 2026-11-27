import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Headline from "@/components/motion/Headline";
import Lines from "@/components/motion/Lines";
import RevealImage from "@/components/motion/RevealImage";
import KystIcon from "@/components/icons/Kyst";
import { Portrait } from "@/components/Megler";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { kontorer, meglere, tel } from "@/lib/content";

export const metadata: Metadata = {
  title: "Kontorer i Larvik og Stavern",
  description:
    "Besøk Leinæs & Partners i Dr. Holms vei 3 i Larvik eller Verftsgaten 2 i Stavern — Staverns eneste meglerkontor. Adresse, åpningstider og meglere.",
  alternates: { canonical: "/kontorer" },
};

export default function KontorerPage() {
  return (
    <>
      <PageHero
        image="fyrAerial"
        alt="Fyrlykt i åpent hav, sett ovenfra"
        label="Kontorer"
        title="Larvik & Stavern"
        intro="Distriktets eneste meglerfirma med kontor i begge byene. Stikk innom — kaffen er på."
        size="tall"
      />

      {kontorer.map((k, idx) => {
        const team = meglere.filter((m) => m.kontorer.includes(k.slug));
        const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Leinæs & Partners, ${k.gate}, ${k.postnr} ${k.sted}`)}`;
        return (
          <section key={k.slug} id={k.slug} className={`scroll-mt-20 ${idx % 2 ? "bg-sea text-white" : "bg-sand"}`}>
            <div className="mx-auto max-w-[1680px] px-6 py-28 sm:px-10 lg:py-40">
              <div className="grid gap-14 lg:grid-cols-12">
                <div className={`lg:col-span-6 ${idx % 2 ? "lg:order-2 lg:col-start-7" : ""}`}>
                  <RevealImage image={k.bilde} alt={`Kontoret i ${k.navn}`} className="aspect-[4/3]" sizes="(min-width:1024px) 50vw, 100vw" />
                  <Lines
                    as="figcaption"
                    className={`mt-4 text-sm ${idx % 2 ? "text-white/60" : "text-sea/65"}`}
                    delay={0.5}
                    lines={[`Kontor ${k.navn} — ${k.gate}`, "Plassholderbilde — erstattes med foto av kontoret."]}
                  />
                </div>
                <div className={`flex flex-col justify-center lg:col-span-5 ${idx % 2 ? "lg:order-1" : "lg:col-start-8"}`}>
                  <Lines lines={[`Kontor 0${idx + 1}`]} lineClassName={`label ${idx % 2 ? "text-brass-light" : "text-brass-ink"}`} />
                  <Headline className="h-xl mt-4">{k.navn}</Headline>
                  <p className={`mt-6 max-w-md text-lg leading-relaxed ${idx % 2 ? "text-white/70" : "text-sea/70"}`}>{k.ingress}</p>

                  <dl className={`mt-10 grid gap-8 border-t pt-8 sm:grid-cols-2 ${idx % 2 ? "border-white/15" : "border-sea/15"}`}>
                    <div data-kyst-hover className="flex gap-4">
                      <KystIcon name="kart" size={40} className={idx % 2 ? "text-brass-light" : "text-brass"} />
                      <div>
                        <dt className="label opacity-60">Adresse</dt>
                        <dd className="mt-2">
                          <address className="not-italic">
                            {k.gate}
                            <br />
                            {k.postnr} {k.sted}
                          </address>
                          <TextLink href={maps} className="label mt-3 text-[10px]">
                            Veibeskrivelse
                          </TextLink>
                        </dd>
                      </div>
                    </div>
                    <div data-kyst-hover className="flex gap-4">
                      <KystIcon name="kompass" size={40} className={idx % 2 ? "text-brass-light" : "text-brass"} />
                      <div>
                        <dt className="label opacity-60">Åpningstider</dt>
                        <dd className="mt-2 space-y-1">
                          {k.apningstider.map((a) => (
                            <p key={a.dager}>
                              {a.dager}
                              <br />
                              <span className="opacity-70">{a.tid}</span>
                            </p>
                          ))}
                        </dd>
                      </div>
                    </div>
                    <div data-kyst-hover className="flex gap-4 sm:col-span-2">
                      <KystIcon name="telefon" size={40} className={idx % 2 ? "text-brass-light" : "text-brass"} />
                      <div>
                        <dt className="label opacity-60">Kontakt</dt>
                        <dd className="mt-2 flex flex-wrap gap-x-8 gap-y-1">
                          <TextLink href={tel(k.telefon)}>{k.telefon}</TextLink>
                          <TextLink href={`mailto:${k.epost}`}>{k.epost}</TextLink>
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="mt-24">
                <div className="flex items-end justify-between gap-6">
                  <h3 className="display h-md">Teamet i {k.navn}</h3>
                  <TextLink href="/meglere" className="label hidden sm:inline-block">
                    Alle meglere
                  </TextLink>
                </div>
                <ul className="no-scrollbar -mx-6 mt-10 flex snap-x gap-5 overflow-x-auto px-6 sm:-mx-10 sm:px-10 lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0">
                  {team.map((m) => (
                    <li key={m.slug} className="w-[46vw] shrink-0 snap-start sm:w-[28vw] lg:w-auto">
                      <Link href={`/meglere#${m.slug}`} className="group block">
                        <Portrait megler={m} />
                        <p className="mt-3 font-serif text-xl leading-tight">{m.navn}</p>
                        <p className="label mt-1 text-[9px] opacity-55">{m.tittel}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        );
      })}

      <section className="mx-auto flex max-w-[1680px] flex-col items-start gap-8 px-6 py-24 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
        <p className="display h-md max-w-[20ch]">Vil du heller at vi kommer til deg?</p>
        <ButtonLink href="/selge#verdivurdering" variant="brass">
          Bestill verdivurdering
        </ButtonLink>
      </section>
    </>
  );
}
