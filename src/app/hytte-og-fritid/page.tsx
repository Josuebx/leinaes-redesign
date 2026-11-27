import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Headline from "@/components/motion/Headline";
import Lines from "@/components/motion/Lines";
import RevealImage from "@/components/motion/RevealImage";
import HorizontalGallery, { GalleryItem } from "@/components/HorizontalGallery";
import PropertyCard from "@/components/PropertyCard";
import KystIcon, { type KystName } from "@/components/icons/Kyst";
import { ButtonLink } from "@/components/ui/Button";
import { listings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Hytte & fritid — hyttemegler i Larvik og Stavern",
  description:
    "Distriktets største hyttemegler. Vi selger hytter og fritidsboliger ved sjøen i Stavern, Helgeroa, Nevlunghavn, Ula, Kjerringvik og resten av Larvik-kysten.",
  alternates: { canonical: "/hytte-og-fritid" },
};

const OMRADER = [
  { navn: "Stavern", tekst: "Sommerbyen med havn, gjestehavn og svaberg rett utenfor sentrum." },
  { navn: "Helgeroa & Nevlunghavn", tekst: "Ytterst mot havet — skjærgård, fiskevær og lange kvelder i vestsola." },
  { navn: "Ula & Viksfjord", tekst: "Lune viker, sandstrender og hytter tett på vannet." },
  { navn: "Kjerringvik & Tjølling", tekst: "Østsiden av Larviksfjorden, med båthavner og frodig kystskog." },
];

const RAD: { icon: KystName; t: string; d: string }[] = [
  { icon: "kart", t: "Strandsone & regulering", d: "Hva kan bygges, og hva kan ikke? Vi kjenner reguleringsplanene langs kysten og hjelper deg å lese dem riktig." },
  { icon: "bat", t: "Båtplass & brygge", d: "Er båtplassen tinglyst, leid eller felles? Det kan utgjøre en stor forskjell — vi avklarer det før salget." },
  { icon: "nokkel", t: "Vei, vann & avløp", d: "Helårsvei, kommunalt vann eller egen brønn — vi sørger for at kjøperne får klare svar." },
  { icon: "bolge", t: "Rett pris for sjøtomten", d: "Hyttemarkedet følger sine egne regler. Utsikt, solforhold og strandlinje veier tungt i prisingen." },
];

export default function HyttePage() {
  const hytter = listings.filter((l) => l.kategorier.includes("hytte"));
  return (
    <>
      <PageHero
        image="cabinDusk"
        alt="Hytte i solnedgang mellom furutrær"
        label="Hytte & fritid"
        title="Hytta ved sjøen"
        intro="Leinæs & Partners er distriktets største hyttemegler. Vi kjenner kystlinjen fra Kjerringvik til Helgeroa — og vet hva som gjør en hytte til et sted man kommer tilbake til."
      >
        <ButtonLink href="/kjope?filter=hytte">Hytter til salgs</ButtonLink>
        <ButtonLink href="/selge#verdivurdering" className="hidden sm:inline-flex">
          Verdivurdering av hytte
        </ButtonLink>
      </PageHero>

      <section className="mx-auto max-w-[1680px] px-6 py-32 sm:px-10 lg:py-48">
        <div className="grid gap-12 lg:grid-cols-12">
          <Lines className="lg:col-span-3" lines={["Distriktets største hyttemegler"]} lineClassName="label text-brass-ink" />
          <div className="lg:col-span-9">
            <Headline className="h-lg max-w-[18ch]">Å selge en hytte er å selge somrene som har vært der.</Headline>
            <Lines
              className="mt-10 max-w-xl text-lg leading-relaxed text-sea/70"
              lines={[
                "Hyttekjøpere leter etter en følelse like mye som et antall kvadratmeter. Vi vet hvordan vi skal fortelle om morgensola på svaberget, båtplassen i bukta og stien ned til badeplassen.",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Områder */}
      <section className="bg-sea text-white">
        <div className="mx-auto grid max-w-[1680px] gap-16 px-6 py-28 sm:px-10 lg:grid-cols-12 lg:py-40">
          <div className="lg:col-span-5">
            <RevealImage image="verdensEnde" alt="Svaberg og vippefyret på Verdens ende" className="aspect-[4/5]" sizes="(min-width:1024px) 40vw, 100vw" />
            <Lines
              as="figcaption"
              className="mt-4 text-sm text-white/55"
              delay={0.5}
              lines={["Svaberg, holmer og hytter i rødt og hvitt.", "Plassholderbilde — byttes med kundens egne bilder."]}
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Lines lines={["Hytteområdene"]} lineClassName="label text-brass-light" />
            <Headline className="h-lg mt-6">Langs hele Larvik-kysten</Headline>
            <ul className="mt-12 border-t border-white/15">
              {OMRADER.map((o) => (
                <li key={o.navn} className="grid gap-2 border-b border-white/15 py-7 sm:grid-cols-[1fr_1.3fr] sm:gap-8">
                  <p className="font-serif text-3xl">{o.navn}</p>
                  <p className="text-white/65">{o.tekst}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Råd */}
      <section className="mx-auto max-w-[1680px] px-6 py-32 sm:px-10 lg:py-44">
        <Lines lines={["Det vi sjekker for deg"]} lineClassName="label text-brass-ink" />
        <Headline className="h-lg mt-6 max-w-[16ch]">Kystnær eiendom krever kystnær kunnskap</Headline>
        <ul className="mt-20 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {RAD.map((r) => (
            <li key={r.t} data-kyst-hover className="group">
              <KystIcon name={r.icon} size={56} className="text-sea/80 transition-colors duration-500 group-hover:text-brass" />
              <h3 className="mt-8 font-serif text-3xl leading-tight">{r.t}</h3>
              <p className="mt-4 leading-relaxed text-sea/70">{r.d}</p>
            </li>
          ))}
        </ul>
      </section>

      <HorizontalGallery
        intro={
          <div className="pr-4">
            <p className="label text-brass-light">Hytter til salgs nå</p>
            <h2 className="display h-lg mt-6">Ved sjøen</h2>
            <p className="mt-6 max-w-sm text-white/65">Fritidsboliger fra Kjerringvik til Nevlunghavn.</p>
            <p className="label mt-4 text-[9px] text-white/40">Demodata — erstattes med ekte annonser</p>
            <div className="mt-10">
              <ButtonLink href="/kjope?filter=hytte">Alle hytter</ButtonLink>
            </div>
          </div>
        }
      >
        {hytter.map((l) => (
          <GalleryItem key={l.slug}>
            <PropertyCard listing={l} tone="dark" sizes="(min-width:1024px) 26vw, 78vw" />
          </GalleryItem>
        ))}
      </HorizontalGallery>

      <section className="relative h-[90svh] min-h-[560px] bg-sea text-white">
        <RevealImage image="islandSunset" alt="Holme i solnedgang" shade className="absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1680px] px-6 pb-16 sm:px-10 sm:pb-24">
          <Headline className="h-lg max-w-[14ch]">Skal du selge hytta?</Headline>
          <Lines className="mt-6 max-w-md text-white/75" delay={0.5} lines={["Få en gratis verdivurdering fra distriktets største hyttemegler."]} />
          <div className="mt-10">
            <ButtonLink href="/selge#verdivurdering">Gratis verdivurdering</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
