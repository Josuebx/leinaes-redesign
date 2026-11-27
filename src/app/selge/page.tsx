import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Headline from "@/components/motion/Headline";
import Lines from "@/components/motion/Lines";
import RevealImage from "@/components/motion/RevealImage";
import KystIcon, { type KystName } from "@/components/icons/Kyst";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import Verdivurdering from "./Verdivurdering";
import { firma, tel } from "@/lib/content";

export const metadata: Metadata = {
  title: "Selge bolig eller hytte — gratis verdivurdering",
  description:
    "Skal du selge bolig eller hytte i Larvik eller Stavern? Bestill gratis og uforpliktende verdivurdering fra Larviks eldste meglerfirma.",
  alternates: { canonical: "/selge" },
};

const PROSESS: { icon: KystName; t: string; d: string }[] = [
  {
    icon: "kompass",
    t: "Verdivurdering",
    d: "Vi kommer på befaring, ser eiendommen med egne øyne og gir deg en realistisk vurdering basert på lokale salg — gratis og uforpliktende.",
  },
  {
    icon: "nokkel",
    t: "Oppdrag & forberedelser",
    d: "Vi signerer oppdragsavtale, bestiller tilstandsrapport og fotograf, og gir deg råd om hva som løfter boligen før salg.",
  },
  {
    icon: "fyr",
    t: "Markedsføring",
    d: "Annonse på FINN, målrettet synlighet i sosiale medier og nettverket vårt — inkludert kjøpere som allerede har bedt oss se etter.",
  },
  {
    icon: "hytte",
    t: "Visning",
    d: "Vi holder visningene selv, følger opp interessenter personlig og forteller kjøperne om nabolaget — ikke bare om kvadratmeterne.",
  },
  {
    icon: "bolge",
    t: "Budrunde",
    d: "Trygg og ryddig budrunde etter gjeldende regler. Du får råd underveis, men det er alltid du som bestemmer.",
  },
  {
    icon: "bat",
    t: "Kontrakt, oppgjør & overtakelse",
    d: "Vi setter opp kjøpekontrakt, håndterer oppgjøret og er med deg helt til nøklene er overlevert.",
  },
];

export default function SelgePage() {
  return (
    <>
      <PageHero
        image="houseWoodModern"
        alt="Moderne trehus i kveldslys"
        label="Selge"
        title="Et godt salg starter lokalt"
        intro="Vi kjenner kjøperne, prisene og gatene i Larvik og Stavern. Det merkes i resultatet — og i prosessen."
      >
        <ButtonLink href="#verdivurdering">Gratis verdivurdering</ButtonLink>
        <ButtonLink href="#prosess" className="hidden sm:inline-flex">
          Slik selger vi
        </ButtonLink>
      </PageHero>

      {/* Prosess */}
      <section id="prosess" className="mx-auto max-w-[1680px] scroll-mt-20 px-6 py-32 sm:px-10 lg:py-44">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Lines lines={["Salgsprosessen"]} lineClassName="label text-brass-ink" />
            <Headline className="h-lg mt-6">Seks steg. Én megler hele veien.</Headline>
            <Lines
              className="mt-8 max-w-sm text-sea/70"
              lines={["Du har samme megler fra første befaring til overtakelse — en som kjenner både eiendommen og deg."]}
            />
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {PROSESS.map((p, i) => (
              <li key={p.t} className="group grid grid-cols-[auto_1fr] gap-6 border-t border-sea/15 py-10 sm:gap-10" data-kyst-hover>
                <div className="flex flex-col items-center gap-4">
                  <span className="label text-brass-ink">0{i + 1}</span>
                  <KystIcon name={p.icon} size={52} className="text-sea/80 transition-colors duration-500 group-hover:text-brass" />
                </div>
                <div>
                  <h3 className="font-serif text-3xl leading-tight sm:text-4xl">{p.t}</h3>
                  <p className="mt-4 max-w-xl leading-relaxed text-sea/70">{p.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Bilde-pause */}
      <section className="relative h-[90svh] min-h-[560px] bg-sea text-white">
        <RevealImage image="pebbleCoast" alt="Rullesteinskyst med fyr i det fjerne" shade className="absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1680px] px-6 pb-16 sm:px-10 sm:pb-24">
          <Headline className="h-lg max-w-[16ch]">Lokalkunnskap er verdi du kan måle.</Headline>
          <Lines
            className="mt-6 max-w-md text-white/75"
            delay={0.6}
            lines={["Hvilken vei sola går. Hvilke skoler som er populære.", "Hvem som har ventet i tre år på akkurat denne utsikten."]}
          />
        </div>
      </section>

      {/* Skjema */}
      <section id="verdivurdering" className="scroll-mt-20 bg-sand">
        <div className="mx-auto grid max-w-[1680px] gap-16 px-6 py-32 sm:px-10 lg:grid-cols-12 lg:py-44">
          <div className="lg:col-span-4">
            <Lines lines={["Gratis verdivurdering"]} lineClassName="label text-brass-ink" />
            <Headline className="h-lg mt-6">Hva er eiendommen verdt?</Headline>
            <Lines
              className="mt-8 max-w-sm text-sea/70"
              lines={["Fem korte steg, ett minutt.", "Vi tar kontakt for å avtale befaring — helt uforpliktende."]}
            />
            <div className="mt-12 border-t border-sea/15 pt-8 text-sm text-sea/70">
              <p className="label text-sea/50">Heller ringe?</p>
              <p className="mt-3 font-serif text-3xl text-sea">
                <TextLink href={tel(firma.telefon)}>{firma.telefon}</TextLink>
              </p>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <div className="bg-white/55 p-6 sm:p-10 lg:p-14">
              <Verdivurdering />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
