import Link from "next/link";
import PageHero from "@/components/PageHero";
import Headline from "@/components/motion/Headline";
import Lines from "@/components/motion/Lines";
import RevealImage from "@/components/motion/RevealImage";
import HorizontalGallery, { GalleryItem } from "@/components/HorizontalGallery";
import PropertyCard from "@/components/PropertyCard";
import KystIcon, { type KystName } from "@/components/icons/Kyst";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Portrait } from "@/components/Megler";
import { firma, kontorer, listings, meglere } from "@/lib/content";

const FAKTA: { icon: KystName; label: string; text: string }[] = [
  { icon: "fyr", label: "Siden lenge før de fleste", text: "Larviks eldste meglerfirma" },
  { icon: "kart", label: "Larvik & Stavern", text: "Distriktets eneste meglerfirma med kontor også i Stavern" },
  { icon: "hytte", label: "Hytte & fritid", text: "Distriktets største hyttemegler" },
];

export default function Home() {
  const tilSalgs = listings.slice(0, 7);
  return (
    <>
      <PageHero
        image="heroCoast"
        alt="Mørk kyst i uvær langs Vestfold"
        label="Eiendomsmegler i Larvik & Stavern — en del av &Partners"
        title={firma.slagord}
        intro="Vi har solgt hjem, hytter og drømmer langs denne kysten lenger enn noen andre i Larvik."
        caption="59°03′N — 10°02′Ø"
      >
        <ButtonLink href="/kjope">Se boliger til salgs</ButtonLink>
        <ButtonLink href="/selge#verdivurdering" className="hidden sm:inline-flex">
          Gratis verdivurdering
        </ButtonLink>
      </PageHero>

      {/* Arena: statement */}
      <section className="mx-auto max-w-[1680px] px-6 py-32 sm:px-10 lg:py-48">
        <div className="grid gap-16 lg:grid-cols-12">
          <Lines className="lg:col-span-3" lines={["Larviks eldste meglerfirma"]} lineClassName="label text-brass-ink" />
          <div className="lg:col-span-9">
            <Headline className="h-lg max-w-[18ch]">
              Vi kjenner hver vik, hvert svaberg og hvert nabolag mellom Lågen og Nevlunghavn.
            </Headline>
            <Lines
              className="mt-10 max-w-xl text-lg leading-relaxed text-sea/70"
              lines={[
                "Lokalkunnskap er ikke et slagord for oss — det er hele forretningen. Den avgjør hvem vi ringer, hvordan vi priser og hva vi forteller kjøperne om stedet de flytter til.",
              ]}
            />
          </div>
        </div>
        <ul className="mt-24 grid gap-px border-t border-sea/15 sm:grid-cols-3 lg:mt-32">
          {FAKTA.map((f) => (
            <li key={f.text} className="group pt-10 sm:pr-10" data-kyst-hover>
              <KystIcon name={f.icon} size={56} className="text-brass" />
              <p className="label mt-8 text-sea/65">{f.label}</p>
              <p className="mt-3 font-serif text-3xl leading-tight">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Fullskjerm: Hytte */}
      <section className="relative h-[110svh] min-h-[640px] bg-sea text-white">
        <RevealImage
          image="verdensEnde"
          alt="Svaberg og vippefyret på Verdens ende"
          shade
          className="absolute inset-0"
        />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1680px] px-6 pb-16 sm:px-10 sm:pb-24">
          <Lines lines={["Hytte & fritid"]} lineClassName="label text-white/80" delay={0.2} />
          <Headline className="h-lg mt-6 max-w-[14ch]">Distriktets største hyttemegler</Headline>
          <Lines
            className="mt-6 max-w-md text-white/75"
            delay={0.6}
            lines={["Fra Kjerringvik i øst til Helgeroa i vest.", "Vi vet hva som gjør en hytte til et sted man kommer tilbake til."]}
          />
          <div className="mt-10">
            <ButtonLink href="/hytte-og-fritid">Hytte & fritid</ButtonLink>
          </div>
        </div>
      </section>

      {/* Til salgs nå — horisontal pinned */}
      <HorizontalGallery
        intro={
          <div className="pr-4">
            <p className="label text-brass-light">Til salgs nå</p>
            <h2 className="display h-lg mt-6">Boliger langs kysten</h2>
            <p className="mt-6 max-w-sm text-white/65">
              Et utvalg av eiendommene vi har for salg i Larvik, Stavern og hytteområdene rundt.
            </p>
            <p className="label mt-4 text-[9px] text-white/60">Demodata — erstattes med ekte annonser</p>
            <div className="mt-10">
              <ButtonLink href="/kjope">Alle eiendommer</ButtonLink>
            </div>
          </div>
        }
      >
        {tilSalgs.map((l) => (
          <GalleryItem key={l.slug}>
            <PropertyCard listing={l} tone="dark" sizes="(min-width:1024px) 26vw, (min-width:640px) 44vw, 78vw" />
          </GalleryItem>
        ))}
      </HorizontalGallery>

      {/* Selge */}
      <section className="mx-auto grid max-w-[1680px] gap-16 px-6 py-32 sm:px-10 lg:grid-cols-12 lg:py-48">
        <div className="lg:col-span-5">
          <RevealImage image="livingWarm" alt="Lys stue med store vinduer" className="aspect-[4/5]" sizes="(min-width:1024px) 40vw, 100vw" />
          <Lines
            as="figcaption"
            className="mt-4 text-sm text-sea/55"
            lines={["Selge bolig", "En god prosess starter med riktig pris."]}
            delay={0.5}
          />
        </div>
        <div className="flex flex-col justify-center lg:col-span-6 lg:col-start-7">
          <Lines lines={["Selge"]} lineClassName="label text-brass-ink" />
          <Headline className="h-lg mt-6">Hva er boligen din verdt?</Headline>
          <Lines
            className="mt-8 max-w-lg text-lg leading-relaxed text-sea/70"
            lines={[
              "En verdivurdering fra oss er gratis og uforpliktende. Du får en megler som kjenner gaten din, prisene i området og hvem som leter etter akkurat ditt hjem.",
            ]}
          />
          <ol className="mt-12 space-y-0 border-t border-sea/15">
            {["Verdivurdering", "Forberedelser & markedsføring", "Visning & budrunde", "Kontrakt & oppgjør"].map((s, i) => (
              <li key={s} className="flex items-baseline gap-6 border-b border-sea/15 py-5">
                <span className="label text-brass-ink">0{i + 1}</span>
                <span className="font-serif text-2xl">{s}</span>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap items-center gap-8">
            <ButtonLink href="/selge#verdivurdering" variant="brass">
              Bestill verdivurdering
            </ButtonLink>
            <TextLink href="/selge" className="label">
              Slik selger vi
            </TextLink>
          </div>
        </div>
      </section>

      {/* Kontorer over foto */}
      <section className="relative min-h-[100svh] bg-sea text-white">
        <RevealImage image="coastRocksDusk" alt="Svaberg i skumring ved Stavern" shade className="absolute inset-0" />
        <div className="relative mx-auto flex min-h-[100svh] max-w-[1680px] flex-col justify-end px-6 pb-16 pt-40 sm:px-10 sm:pb-24">
          <Lines lines={["Kontorer"]} lineClassName="label text-white/80" />
          <Headline className="h-lg mt-6 max-w-[16ch]">To kontorer. Én kystlinje.</Headline>
          <div className="mt-14 grid gap-10 border-t border-white/20 pt-10 sm:grid-cols-2 lg:max-w-4xl">
            {kontorer.map((k) => (
              <div key={k.slug} data-kyst-hover className="flex gap-5">
                <KystIcon name={k.slug === "stavern" ? "fyr" : "kompass"} size={48} className="text-brass-light" />
                <div>
                  <p className="font-serif text-3xl">{k.navn}</p>
                  <p className="mt-2 text-white/70">
                    {k.gate}, {k.postnr} {k.sted}
                  </p>
                  <TextLink href={`/kontorer#${k.slug}`} className="label mt-4 text-white">
                    Se kontoret
                  </TextLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meglere */}
      <section className="mx-auto max-w-[1680px] px-6 py-32 sm:px-10 lg:py-48">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Lines lines={["Meglerne"]} lineClassName="label text-brass-ink" />
            <Headline className="h-lg mt-6 max-w-[14ch]">Lokale meglere, lange relasjoner</Headline>
          </div>
          <TextLink href="/meglere" className="label">
            Møt hele teamet ({meglere.length})
          </TextLink>
        </div>
        <ul className="no-scrollbar -mx-6 mt-16 flex snap-x gap-6 overflow-x-auto px-6 sm:-mx-10 sm:px-10 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
          {meglere.slice(0, 5).map((m) => (
            <li key={m.slug} className="w-[62vw] shrink-0 snap-start sm:w-[34vw] lg:w-auto">
              <Link href={`/meglere#${m.slug}`} className="group block">
                <Portrait megler={m} className="transition-transform duration-700 group-hover:-translate-y-1" />
                <p className="mt-4 font-serif text-2xl leading-tight">{m.navn}</p>
                <p className="label mt-1.5 text-[9.5px] text-sea/55">{m.tittel}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* &Partners */}
      <section className="border-t border-sea/10 bg-sand-2/60">
        <div className="mx-auto grid max-w-[1680px] gap-10 px-6 py-24 sm:px-10 lg:grid-cols-12 lg:items-center">
          <p className="font-serif text-6xl leading-none lg:col-span-4 lg:text-8xl">
            <span className="italic text-brass">&amp;</span>Partners
          </p>
          <div className="lg:col-span-5">
            <p className="label text-brass-ink">En del av &amp;Partners</p>
            <p className="mt-4 text-lg leading-relaxed text-sea/75">
              Leinæs & Partners er en del av &amp;Partners — en uavhengig eiendomsmeglerkjede som ikke er eid av en bank. Du får
              lokale meglere med en hel kjedes ryggdekning.
            </p>
          </div>
          <div className="lg:col-span-3 lg:text-right">
            <ButtonLink href={firma.kjedeUrl} variant="brass">
              partners.no
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
