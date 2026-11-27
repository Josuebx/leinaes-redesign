/**
 * Ordmerke for Leinæs & Partners.
 * NB: Dette er en typografisk plassholder. Bytt til kundens offisielle logo-fil
 * (SVG fra &Partners-kjedens profilmanual) i /public/logo/ — se README.
 */
export default function Logo({ className = "", sub = true }: { className?: string; sub?: boolean }) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className="font-serif text-[1.6rem] tracking-[-0.01em] sm:text-[1.75rem]">
        Leinæs <span className="italic text-brass">&amp;</span>Partners
      </span>
      {sub && <span className="label mt-1.5 text-[8.5px] opacity-70">Larvik · Stavern</span>}
    </span>
  );
}
