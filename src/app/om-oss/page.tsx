import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Headline from "@/components/motion/Headline";
import Lines from "@/components/motion/Lines";
import RevealImage from "@/components/motion/RevealImage";
import KystIcon, { type KystName } from "@/components/icons/Kyst";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { firma } from "@/lib/content";

export const metadata: Metadata = {
  title: "Om oss — Larviks eldste meglerfirma",
  description:
    "Leinæs & Partners (Meglerhuset Leinæs AS) er Larviks eldste meglerfirma, distriktets eneste med kontor i Stavern og distriktets største hyttemegler. En del av &Partners.",
  alternates: { canonical: "/om-oss" },
};

// NB: Historikken er skrevet uten årstall fordi de ikke er publisert offentlig.
// Legg inn grunnleggelsesår og milepæler fra kunden her.
const KAPITLER: { icon: KystName; label: string; t: string; d: string }[] = [
  {
    icon: "fyr",
    label: "Kapittel I",
    t: "Røttene i Larvik",
    d: "Leinæs-navnet har vært en del av eiendomsmarkedet i Larvik lenger enn noe annet meglerfirma i byen. Det har gitt oss noe som ikke kan kjøpes: et nettverk av kjøpere, selgere og fagfolk som bare kommer med tid og tillit.",
  },
  {
    icon: "kart",
    label: "Kapittel II",
    t: "Et kontor i Stavern",
    d: "Vi åpnet kontor i Verftsgaten i Stavern — og er i dag det eneste meglerfirmaet i distriktet med kontor i begge byene. Nærhet betyr at vi er der når hytteeiere og fastboende trenger oss.",
  },
  {
    icon: "hytte",
    label: "Kapittel III",
    t: "Distriktets største hyttemegler",
    d: "Kysten fra Kjerringvik til Helgeroa er vårt hjemmemarked. Over tid har hytte og fritid blitt en egen spesialitet — og i dag selger ingen i distriktet flere hytter enn oss.",
  },
  {
    icon: "bat",
    label: "Kapittel IV",
    t: "En del av &Partners",
    d: "Som en del av &Partners er vi fortsatt lokalt eid og drevet av partnerne selv, men med ryggdekning, systemer og fagmiljø fra en landsdekkende, uavhengig meglerkjede som ikke er eid av en bank.",
  },
];

export default function OmOssPage() {
  return (
    <>
      <PageHero
        image="flagSunset"
        alt="Norsk flagg i kveldssol over kysten"
        label="Om oss"
        title="Larviks eldste meglerfirma"
        intro={`${firma.slagord}. Det er ikke bare et slagord — det er grunnen til at vi finnes.`}
      />

      <section className="mx-auto max-w-[1680px] px-6 py-32 sm:px-10 lg:py-48">
        <div className="grid gap-12 lg:grid-cols-12">
          <Lines className="lg:col-span-3" lines={["Meglerhuset Leinæs AS"]} lineClassName="label text-brass-ink" />
          <div className="lg:col-span-9">
            <Headline className="h-lg max-w-[20ch]">
              Vi er et partnereid meglerhus med kontor i Larvik og Stavern — og en hel kystlinje som arbeidsplass.
            </Headline>
            <Lines
              className="mt-10 max-w-xl text-lg leading-relaxed text-sea/70"
              lines={[
                "Vi selger brukte boliger, nye boliger, prosjekter og hytter. Det som binder alt sammen er kunnskapen om stedet: hvem som bor hvor, hva som er solgt, og hva som gjør et nabolag til et hjem.",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Historie — kapitler */}
      <section className="bg-sea text-white">
        <div className="mx-auto max-w-[1680px] px-6 py-28 sm:px-10 lg:py-40">
          <Lines lines={["Historien"]} lineClassName="label text-brass-light" />
          <Headline className="h-lg mt-6 max-w-[14ch]">Fire kapitler langs kysten</Headline>
          <ol className="mt-20 grid gap-px border-t border-white/15 lg:grid-cols-4">
            {KAPITLER.map((k) => (
              <li key={k.t} className="group border-b border-white/15 py-10 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0" data-kyst-hover>
                <KystIcon name={k.icon} size={56} className="text-brass-light" />
                <p className="label mt-8 text-white/45">{k.label}</p>
                <h3 className="mt-3 font-serif text-3xl leading-tight">{k.t}</h3>
                <p className="mt-5 leading-relaxed text-white/65">{k.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative h-[100svh] min-h-[600px] bg-sea text-white">
        <RevealImage image="seaSunset" alt="Havet i solnedgang" shade className="absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1680px] px-6 pb-16 sm:px-10 sm:pb-24">
          <Lines lines={["Verdien av lokalkunnskap"]} lineClassName="label text-white/80" />
          <Headline className="h-lg mt-6 max-w-[18ch]">Vi bor her. Vi handler her. Vi blir her.</Headline>
        </div>
      </section>

      {/* &Partners */}
      <section className="mx-auto grid max-w-[1680px] gap-16 px-6 py-32 sm:px-10 lg:grid-cols-12 lg:py-44">
        <div className="lg:col-span-5">
          <p className="font-serif text-7xl leading-none sm:text-8xl lg:text-9xl">
            <span className="italic text-brass">&amp;</span>Partners
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Lines lines={["En del av &Partners"]} lineClassName="label text-brass-ink" />
          <Headline className="h-md mt-6">Lokalt eid. Nasjonalt nettverk.</Headline>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-sea/70">
            <p>
              &amp;Partners er en uavhengig eiendomsmeglerkjede med lokale meglerhus over hele landet. Kjeden er ikke eid av en bank, og meglerhusene
              drives lokalt.
            </p>
            <p>
              For deg betyr det en megler som kjenner Larvik og Stavern, med verktøyene, fagmiljøet og markedsføringen til en hel kjede i ryggen.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <ButtonLink href={firma.kjedeUrl} variant="brass">
              Besøk partners.no
            </ButtonLink>
            <TextLink href="/meglere" className="label">
              Møt meglerne
            </TextLink>
          </div>
        </div>
      </section>

      <section className="border-t border-sea/10">
        <dl className="mx-auto grid max-w-[1680px] gap-8 px-6 py-16 text-sm sm:grid-cols-3 sm:px-10">
          <div>
            <dt className="label text-sea/50">Juridisk navn</dt>
            <dd className="mt-2">{firma.juridiskNavn}</dd>
          </div>
          <div>
            <dt className="label text-sea/50">Org.nr.</dt>
            <dd className="mt-2">{firma.orgnr}</dd>
          </div>
          <div>
            <dt className="label text-sea/50">Kjede</dt>
            <dd className="mt-2">&amp;Partners</dd>
          </div>
        </dl>
      </section>
    </>
  );
}
