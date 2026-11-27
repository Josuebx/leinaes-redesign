import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import ListingBrowser from "./ListingBrowser";
import { listings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Kjøpe bolig i Larvik og Stavern",
  description:
    "Boliger, nybygg og hytter til salgs i Larvik, Stavern og kystområdene i Vestfold. Filtrer på Larvik, Stavern, hytte eller nybygg.",
  alternates: { canonical: "/kjope" },
};

export default function KjopePage() {
  return (
    <>
      <PageHero
        image="fyrFaerder"
        alt="Færder fyr på svaberget"
        label="Kjøpe"
        title="Til salgs langs kysten"
        intro="Boliger, nybygg og hytter i Larvik, Stavern og hytteområdene rundt — alle presentert av meglere som kjenner stedet."
        size="tall"
      />
      <section className="mx-auto max-w-[1680px] px-6 py-24 sm:px-10 lg:py-32">
        <div
          role="note"
          className="mb-12 flex items-start gap-4 border border-brass/40 bg-brass/10 px-5 py-4 text-sm text-sea/80"
        >
          <span className="label shrink-0 pt-0.5 text-brass-ink">Demo</span>
          <span>
            Eiendommene på denne siden er demodata for å vise designet. De erstattes med ekte oppdrag fra{" "}
            <code className="text-xs">/content/listings.json</code> før lansering.
          </span>
        </div>
        <Suspense fallback={<div className="h-[60vh]" />}>
          <ListingBrowser listings={listings} />
        </Suspense>
      </section>
    </>
  );
}
