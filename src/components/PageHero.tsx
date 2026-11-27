import type { ReactNode } from "react";
import RevealImage from "@/components/motion/RevealImage";
import Headline from "@/components/motion/Headline";
import Lines from "@/components/motion/Lines";
import type { ImageKey } from "@/lib/images";

/**
 * Fullskjerm-hero: foto a sangre, degradado inferior, texto mínimo.
 */
export default function PageHero({
  image,
  alt,
  label,
  title,
  intro,
  children,
  size = "full",
  caption,
}: {
  image: ImageKey;
  alt: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  size?: "full" | "tall";
  caption?: string;
}) {
  return (
    <section className={`relative bg-sea text-white ${size === "full" ? "h-[100svh] min-h-[620px]" : "h-[78svh] min-h-[560px]"}`}>
      <RevealImage image={image} alt={alt} priority parallaxOnly shade className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1680px] px-6 pb-14 sm:px-10 sm:pb-20">
        <Lines immediate delay={0.1} lines={[label]} lineClassName="label text-white/80" />
        <Headline as="h1" immediate delay={0.2} className="h-xl mt-6 max-w-[14ch]">
          {title}
        </Headline>
        {(intro || children) && (
          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            {intro && (
              <Lines immediate delay={0.7} className="max-w-md text-base leading-relaxed text-white/80 sm:text-lg" lines={[intro]} />
            )}
            {children && <div className="flex flex-wrap gap-3">{children}</div>}
          </div>
        )}
      </div>
      {caption && (
        <p className="label absolute right-6 top-28 hidden text-[9px] text-white/60 [writing-mode:vertical-rl] sm:right-10 md:block">
          {caption}
        </p>
      )}
    </section>
  );
}
