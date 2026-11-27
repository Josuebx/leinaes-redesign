import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Headline from "@/components/motion/Headline";
import Lines from "@/components/motion/Lines";
import KystIcon from "@/components/icons/Kyst";
import { TextLink } from "@/components/ui/Button";
import KontaktSkjema from "./KontaktSkjema";
import { firma, kontorer, tel } from "@/lib/content";

export const metadata: Metadata = {
  title: "Kontakt eiendomsmegler i Larvik og Stavern",
  description: `Kontakt Leinæs & Partners på ${firma.telefon} eller ${firma.epost}. Kontorer i Dr. Holms vei 3, Larvik og Verftsgaten 2, Stavern.`,
  alternates: { canonical: "/kontakt" },
};

export default function KontaktPage() {
  return (
    <>
      <PageHero
        image="seaSurface"
        alt="Havoverflate i dempet lys"
        label="Kontakt"
        title="Ta en eiendomsprat"
        intro="Ring, skriv eller stikk innom et av kontorene våre i Larvik og Stavern."
        size="tall"
      />

      <section className="mx-auto max-w-[1680px] px-6 py-28 sm:px-10 lg:py-40">
        <div className="grid gap-16 lg:grid-cols-3">
          <div data-kyst-hover className="group">
            <KystIcon name="telefon" size={60} className="text-brass" />
            <p className="label mt-8 text-sea/50">Ring oss</p>
            <p className="mt-3 font-serif text-4xl">
              <TextLink href={tel(firma.telefon)}>{firma.telefon}</TextLink>
            </p>
          </div>
          <div data-kyst-hover className="group">
            <KystIcon name="bat" size={60} className="text-brass" />
            <p className="label mt-8 text-sea/50">Skriv til oss</p>
            <p className="mt-3 font-serif text-4xl">
              <TextLink href={`mailto:${firma.epost}`}>{firma.epost}</TextLink>
            </p>
          </div>
          <div data-kyst-hover className="group">
            <KystIcon name="kart" size={60} className="text-brass" />
            <p className="label mt-8 text-sea/50">Besøk oss</p>
            <ul className="mt-3 space-y-3">
              {kontorer.map((k) => (
                <li key={k.slug}>
                  <span className="font-serif text-2xl">{k.navn}</span>
                  <span className="block text-sea/65">
                    {k.gate}, {k.postnr} {k.sted}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-sea text-white">
        <div className="mx-auto grid max-w-[1680px] gap-16 px-6 py-28 sm:px-10 lg:grid-cols-12 lg:py-40">
          <div className="lg:col-span-4">
            <Lines lines={["Skriv til oss"]} lineClassName="label text-brass-light" />
            <Headline className="h-lg mt-6">Hva kan vi hjelpe deg med?</Headline>
            <p className="mt-8 max-w-sm text-white/65">
              Skal du selge, ønsker du en verdivurdering? Da går det raskest via{" "}
              <TextLink href="/selge#verdivurdering">verdivurderingsskjemaet</TextLink>.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <KontaktSkjema />
          </div>
        </div>
      </section>
    </>
  );
}
