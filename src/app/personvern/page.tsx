import type { Metadata } from "next";
import Headline from "@/components/motion/Headline";
import { TextLink } from "@/components/ui/Button";
import { firma } from "@/lib/content";

export const metadata: Metadata = {
  title: "Personvern og informasjonskapsler",
  description: "Slik behandler Leinæs & Partners (Meglerhuset Leinæs AS) personopplysninger.",
  alternates: { canonical: "/personvern" },
};

// NB: Utkast. Juridisk tekst må kvalitetssikres av kunden / &Partners før lansering.
const SEKSJONER: { t: string; p: string[] }[] = [
  {
    t: "Behandlingsansvarlig",
    p: [
      `${firma.juridiskNavn} (org.nr. ${firma.orgnr}), ${firma.postadresse}, er behandlingsansvarlig for personopplysninger som samles inn via dette nettstedet. Spørsmål om personvern kan rettes til ${firma.epost}.`,
    ],
  },
  {
    t: "Hvilke opplysninger vi behandler",
    p: [
      "Når du fyller ut skjema for verdivurdering eller kontakt, behandler vi opplysningene du selv oppgir: navn, telefonnummer, e-postadresse, adresse til eiendommen og eventuelle opplysninger om eiendommen.",
      "Når du besøker nettstedet, kan det i tillegg registreres tekniske opplysninger som IP-adresse, nettlesertype og hvilke sider du besøker.",
    ],
  },
  {
    t: "Formål og rettslig grunnlag",
    p: [
      "Opplysningene brukes for å besvare henvendelsen din, gjennomføre verdivurdering og eventuelt inngå oppdrag. Behandlingen bygger på ditt samtykke og/eller på at den er nødvendig for å gjennomføre tiltak du har bedt om før en eventuell avtale inngås (personvernforordningen art. 6 nr. 1 bokstav a og b).",
      "Som eiendomsmeglerforetak er vi i tillegg underlagt lovpålagte plikter, blant annet etter eiendomsmeglingsloven og hvitvaskingsloven.",
    ],
  },
  {
    t: "Lagring og deling",
    p: [
      "Vi lagrer ikke opplysningene lenger enn nødvendig for formålet, med mindre lovverket krever lengre oppbevaring. Opplysninger kan deles med databehandlere som leverer tjenester til oss (f.eks. drift av nettsted og fagsystem), og innenfor &Partners-kjeden når det er nødvendig for å gi deg tjenesten.",
    ],
  },
  {
    t: "Informasjonskapsler (cookies)",
    p: [
      "Nettstedet bruker kun teknisk nødvendige informasjonskapsler. Dersom det tas i bruk analyse- eller markedsføringsverktøy, vil vi be om samtykke før disse aktiveres.",
    ],
  },
  {
    t: "Dine rettigheter",
    p: [
      "Du har rett til innsyn, retting, sletting, begrensning og dataportabilitet, og du kan når som helst trekke tilbake et samtykke. Du kan også klage til Datatilsynet dersom du mener behandlingen er i strid med regelverket.",
    ],
  },
];

export default function PersonvernPage() {
  return (
    <>
      <section className="bg-sea pb-20 pt-44 text-white sm:pb-28 sm:pt-52">
        <div className="mx-auto max-w-[1680px] px-6 sm:px-10">
          <p className="label text-brass-light">Personvern</p>
          <Headline as="h1" immediate className="h-lg mt-6 max-w-[16ch]">
            Personvern og informasjonskapsler
          </Headline>
        </div>
      </section>
      <section className="mx-auto max-w-[1680px] px-6 py-24 sm:px-10 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-12">
          <nav aria-label="Innhold" className="lg:col-span-3">
            <ol className="space-y-3 text-sm lg:sticky lg:top-32">
              {SEKSJONER.map((s, i) => (
                <li key={s.t}>
                  <TextLink href={`#s${i + 1}`}>{`${i + 1}. ${s.t}`}</TextLink>
                </li>
              ))}
            </ol>
          </nav>
          <div className="max-w-2xl space-y-16 lg:col-span-8 lg:col-start-5">
            {SEKSJONER.map((s, i) => (
              <article key={s.t} id={`s${i + 1}`} className="scroll-mt-28">
                <h2 className="font-serif text-4xl leading-tight">
                  <span className="label mr-4 align-middle text-brass-ink">0{i + 1}</span>
                  {s.t}
                </h2>
                <div className="mt-6 space-y-4 leading-relaxed text-sea/75">
                  {s.p.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
            <p className="border-t border-sea/15 pt-8 text-sm text-sea/65">Sist oppdatert: november 2026.</p>
          </div>
        </div>
      </section>
    </>
  );
}
