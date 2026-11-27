import type { Metadata } from "next";
import RevealImage from "@/components/motion/RevealImage";
import Headline from "@/components/motion/Headline";
import Lines from "@/components/motion/Lines";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Siden finnes ikke", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative h-[100svh] min-h-[600px] bg-sea text-white">
      <RevealImage image="nightSea" alt="Stille hav i tåke og dis" priority parallaxOnly shade className="absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(237,230,218,0.10),transparent_60%)]" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1680px] px-6 pb-16 sm:px-10 sm:pb-24">
        <Lines immediate lines={["404 — Ukjent farvann"]} lineClassName="label text-white/70" />
        <Headline as="h1" immediate delay={0.2} className="h-xl mt-6 max-w-[12ch]">
          Denne siden har seilt videre
        </Headline>
        <Lines
          immediate
          delay={0.8}
          className="mt-8 max-w-md text-white/75"
          lines={["Lenken du fulgte finnes ikke lenger — kanskje boligen allerede er solgt.", "La oss styre deg tilbake på kurs."]}
        />
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/">Til forsiden</ButtonLink>
          <ButtonLink href="/kjope">Boliger til salgs</ButtonLink>
        </div>
      </div>
    </section>
  );
}
