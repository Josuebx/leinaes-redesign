import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Headline from "@/components/motion/Headline";
import Lines from "@/components/motion/Lines";
import { MeglerCard } from "@/components/Megler";
import { ButtonLink } from "@/components/ui/Button";
import { meglere } from "@/lib/content";

export const metadata: Metadata = {
  title: "Meglere — eiendomsmeglere i Larvik og Stavern",
  description: "Møt eiendomsmeglerne i Leinæs & Partners. Lokale meglere med kontor i Larvik og Stavern.",
  alternates: { canonical: "/meglere" },
};

export default function MeglerePage() {
  return (
    <>
      <PageHero
        image="stavernBoat"
        alt="Robåt i havna i Stavern"
        label="Meglere"
        title="Folkene bak"
        intro="Partnere, advokat og eiendomsmeglere — samlet på to kontorer i Larvik og Stavern."
        size="tall"
      />
      <section className="mx-auto max-w-[1680px] px-6 py-28 sm:px-10 lg:py-40">
        <div className="grid gap-8 lg:grid-cols-12">
          <Lines className="lg:col-span-3" lines={[`${meglere.length} meglere · 2 kontorer`]} lineClassName="label text-brass-ink" />
          <Headline className="h-lg lg:col-span-9 max-w-[18ch]">Ring oss direkte — vi tar telefonen.</Headline>
        </div>
        <ul className="mt-24 grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-4">
          {meglere.map((m) => (
            <li key={m.slug} id={m.slug} className="scroll-mt-28">
              <MeglerCard megler={m} />
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-sea text-white">
        <div className="mx-auto flex max-w-[1680px] flex-col items-start gap-8 px-6 py-24 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
          <p className="display h-md max-w-[22ch]">Usikker på hvem du skal ringe? Start med en verdivurdering.</p>
          <ButtonLink href="/selge#verdivurdering">Gratis verdivurdering</ButtonLink>
        </div>
      </section>
    </>
  );
}
