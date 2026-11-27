import Link from "next/link";
import Logo from "@/components/Logo";
import KystIcon from "@/components/icons/Kyst";
import { TextLink } from "@/components/ui/Button";
import { firma, kontorer, tel } from "@/lib/content";
import { NAV } from "./nav";

export default function Footer() {
  return (
    <footer className="relative bg-sea text-white">
      <div className="mx-auto max-w-[1680px] px-6 pb-28 pt-24 sm:px-10 sm:pb-10 lg:pt-32">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo sub={false} />
            <p className="mt-8 max-w-sm font-serif text-3xl leading-tight text-white/90">{firma.slagord}.</p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              Larviks eldste meglerfirma, distriktets eneste med kontor også i Stavern — og distriktets største hyttemegler.
            </p>
            <a
              href={firma.kjedeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-4 border border-white/20 px-5 py-4 transition-colors hover:border-brass"
            >
              <span className="label text-white/60">En del av</span>
              <span className="font-serif text-2xl leading-none">
                <span className="italic text-brass">&amp;</span>Partners
              </span>
            </a>
          </div>

          {kontorer.map((k) => (
            <div key={k.slug} className="lg:col-span-2" data-kyst-hover>
              <KystIcon name="kart" size={40} className="text-brass" />
              <p className="label mt-6 text-brass-light">Kontor {k.navn}</p>
              <address className="mt-4 not-italic leading-relaxed text-white/80">
                {k.gate}
                <br />
                {k.postnr} {k.sted}
              </address>
              <p className="mt-4 text-sm text-white/60">
                {k.apningstider[0].dager}
                <br />
                {k.apningstider[0].tid}
              </p>
            </div>
          ))}

          <div className="lg:col-span-3">
            <p className="label text-brass-light">Kontakt</p>
            <ul className="mt-4 space-y-2 text-white/80">
              <li>
                <TextLink href={tel(firma.telefon)}>{firma.telefon}</TextLink>
              </li>
              <li>
                <TextLink href={`mailto:${firma.epost}`}>{firma.epost}</TextLink>
              </li>
            </ul>
            <p className="label mt-10 text-brass-light">Sider</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-white/70">
              {[...NAV, { href: "/meglere", label: "Meglere" }, { href: "/personvern", label: "Personvern" }].map((n) => (
                <li key={n.href}>
                  <TextLink href={n.href}>{n.label}</TextLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {firma.juridiskNavn} · Org.nr. {firma.orgnr} · {firma.postadresse}
          </p>
          <p className="flex gap-6">
            <Link href="/personvern" className="link-brass">
              Personvern og informasjonskapsler
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
