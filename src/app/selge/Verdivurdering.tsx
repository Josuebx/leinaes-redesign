"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { gsap } from "gsap";
import KystIcon, { type KystName } from "@/components/icons/Kyst";
import { Button } from "@/components/ui/Button";

type Data = {
  type: string;
  adresse: string;
  postnr: string;
  sted: string;
  bra: string;
  soverom: string;
  byggear: string;
  standard: string;
  tidspunkt: string;
  kontor: string;
  melding: string;
  navn: string;
  telefon: string;
  epost: string;
  samtykke: boolean;
};

const EMPTY: Data = {
  type: "",
  adresse: "",
  postnr: "",
  sted: "",
  bra: "",
  soverom: "",
  byggear: "",
  standard: "",
  tidspunkt: "",
  kontor: "Uansett",
  melding: "",
  navn: "",
  telefon: "",
  epost: "",
  samtykke: false,
};

const TYPES: { v: string; icon: KystName }[] = [
  { v: "Enebolig", icon: "nokkel" },
  { v: "Leilighet", icon: "kompass" },
  { v: "Rekkehus / tomannsbolig", icon: "kart" },
  { v: "Hytte / fritidsbolig", icon: "hytte" },
  { v: "Tomt", icon: "bolge" },
  { v: "Annet", icon: "bat" },
];
const STANDARD = ["Original", "Delvis oppusset", "Nyoppusset", "Nybygg"];
const TIDSPUNKT = ["Så snart som mulig", "Innen 3 måneder", "Innen 6–12 måneder", "Jeg er bare nysgjerrig"];
const STEPS = ["Eiendom", "Adresse", "Detaljer", "Tidspunkt", "Kontakt"];

function validate(step: number, d: Data): Record<string, string> {
  const e: Record<string, string> = {};
  if (step === 0 && !d.type) e.type = "Velg type eiendom.";
  if (step === 1) {
    if (d.adresse.trim().length < 3) e.adresse = "Skriv inn adressen.";
    if (!/^\d{4}$/.test(d.postnr.trim())) e.postnr = "Postnummer har fire siffer.";
    if (d.sted.trim().length < 2) e.sted = "Skriv inn poststed.";
  }
  if (step === 2) {
    if (d.bra && (!/^\d+$/.test(d.bra) || +d.bra < 10 || +d.bra > 2000)) e.bra = "Oppgi bruksareal i hele m².";
    if (d.byggear && (!/^\d{4}$/.test(d.byggear) || +d.byggear < 1700 || +d.byggear > 2030)) e.byggear = "Oppgi et gyldig årstall.";
    if (!d.standard) e.standard = "Velg standard.";
  }
  if (step === 3 && !d.tidspunkt) e.tidspunkt = "Velg et alternativ.";
  if (step === 4) {
    if (d.navn.trim().length < 2) e.navn = "Skriv inn navnet ditt.";
    if (!/^(\+47)?\s?\d{2}\s?\d{2}\s?\d{2}\s?\d{2}$/.test(d.telefon.trim()) && !/^(\+47)?\s?\d{3}\s?\d{2}\s?\d{3}$/.test(d.telefon.trim()))
      e.telefon = "Oppgi et norsk telefonnummer (8 siffer).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.epost.trim())) e.epost = "Oppgi en gyldig e-postadresse.";
    if (!d.samtykke) e.samtykke = "Du må godta at vi kontakter deg.";
  }
  return e;
}

export default function Verdivurdering() {
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Data>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const panel = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);

  const up = <K extends keyof Data>(k: K, v: Data[K]) => {
    setD((p) => ({ ...p, [k]: v }));
    if (errors[k as string]) setErrors((p) => ({ ...p, [k as string]: "" }));
  };

  const go = (to: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dir = to > step ? 1 : -1;
    const el = panel.current;
    const swap = () => {
      setStep(to);
      requestAnimationFrame(() => {
        root.current?.querySelector<HTMLElement>("[data-step-title]")?.focus({ preventScroll: true });
        if (el && !reduce) gsap.fromTo(el, { opacity: 0, x: 40 * dir }, { opacity: 1, x: 0, duration: 0.55, ease: "power3.out" });
      });
    };
    if (el && !reduce) gsap.to(el, { opacity: 0, x: -40 * dir, duration: 0.25, ease: "power2.in", onComplete: swap });
    else swap();
  };

  const next = () => {
    const e = validate(step, d);
    setErrors(e);
    if (Object.keys(e).length) {
      root.current?.querySelector<HTMLElement>("[aria-invalid='true'], [data-err]")?.focus?.();
      return;
    }
    if (step < STEPS.length - 1) go(step + 1);
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (step < STEPS.length - 1) return next();
    const e = validate(step, d);
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/verdivurdering", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(d),
      });
      if (!res.ok) throw new Error();
      setStatus("done");
      requestAnimationFrame(() => root.current?.querySelector<HTMLElement>("[data-step-title]")?.focus());
    } catch {
      setStatus("error");
    }
  };

  const err = (k: string) =>
    errors[k] ? (
      <p id={`err-${k}`} className="mt-2 text-sm text-[#a2462c]" role="alert">
        {errors[k]}
      </p>
    ) : null;

  const field = (k: keyof Data, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="block">
      <span className="label text-sea/60">{label}</span>
      <input
        className="field"
        value={d[k] as string}
        onChange={(e) => up(k, e.target.value as never)}
        aria-invalid={!!errors[k as string]}
        aria-describedby={errors[k as string] ? `err-${k}` : undefined}
        {...props}
      />
      {err(k as string)}
    </label>
  );

  const radios = (k: keyof Data, options: string[], cols = "sm:grid-cols-2") => (
    <div role="radiogroup" className={`grid gap-3 ${cols}`} aria-describedby={errors[k as string] ? `err-${k}` : undefined}>
      {options.map((o) => (
        <label key={o} className="choice">
          <input type="radio" name={k} value={o} checked={d[k] === o} onChange={() => up(k, o as never)} />
          <span className="grid h-4 w-4 place-items-center rounded-full border border-sea/40">
            <span className={`h-2 w-2 rounded-full bg-brass transition-transform ${d[k] === o ? "scale-100" : "scale-0"}`} />
          </span>
          <span>{o}</span>
        </label>
      ))}
    </div>
  );

  if (status === "done")
    return (
      <div ref={root} className="py-10 text-center">
        <div className="mx-auto w-fit text-brass" data-kyst-hover>
          <KystIcon name="fyr" size={72} />
        </div>
        <h3 data-step-title tabIndex={-1} className="display h-md mt-8 outline-none">
          Takk, {d.navn.split(" ")[0]}.
        </h3>
        <p className="mx-auto mt-6 max-w-md text-lg text-sea/70">
          Vi har mottatt forespørselen om verdivurdering av {d.type.toLowerCase()} i {d.adresse}, {d.postnr} {d.sted}. En av
          meglerne våre tar kontakt med deg for å avtale befaring.
        </p>
        <Link href="/kjope" className="btn btn-brass mt-10">
          <span>Se boliger til salgs</span>
          <span className="btn-arrow" aria-hidden />
        </Link>
      </div>
    );

  return (
    <div ref={root}>
      {/* Progresjon */}
      <div className="mb-12">
        <div className="flex items-center justify-between">
          <p className="label text-brass-ink" aria-live="polite">
            Steg {step + 1} av {STEPS.length} — {STEPS[step]}
          </p>
          <ol className="hidden gap-5 sm:flex" aria-hidden>
            {STEPS.map((s, i) => (
              <li key={s} className={`label text-[9.5px] ${i === step ? "text-sea" : i < step ? "text-sea/65" : "text-sea/25"}`}>
                {s}
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-4 h-px bg-sea/15">
          <div className="h-px bg-brass transition-[width] duration-700 ease-out" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
        </div>
      </div>

      <form onSubmit={submit} noValidate>
        <div ref={panel} className="min-h-[340px]">
          {step === 0 && (
            <fieldset>
              <legend data-step-title tabIndex={-1} className="display h-sm mb-8 outline-none">
                Hva vil du ha vurdert?
              </legend>
              <div role="radiogroup" className="grid grid-cols-2 gap-3 lg:grid-cols-3">
                {TYPES.map((t) => (
                  <label key={t.v} className="choice flex-col !items-start gap-5 !py-6" data-kyst-hover>
                    <input type="radio" name="type" value={t.v} checked={d.type === t.v} onChange={() => up("type", t.v)} />
                    <KystIcon name={t.icon} size={44} className={d.type === t.v ? "text-brass" : "text-sea/70"} />
                    <span className="font-serif text-xl leading-tight">{t.v}</span>
                  </label>
                ))}
              </div>
              {err("type")}
            </fieldset>
          )}

          {step === 1 && (
            <fieldset className="space-y-8">
              <legend data-step-title tabIndex={-1} className="display h-sm mb-8 outline-none">
                Hvor ligger eiendommen?
              </legend>
              {field("adresse", "Adresse", { autoComplete: "street-address", placeholder: "F.eks. Storgata 1" })}
              <div className="grid grid-cols-[1fr_2fr] gap-6">
                {field("postnr", "Postnr.", { inputMode: "numeric", autoComplete: "postal-code", maxLength: 4, placeholder: "3290" })}
                {field("sted", "Poststed", { autoComplete: "address-level2", placeholder: "Stavern" })}
              </div>
            </fieldset>
          )}

          {step === 2 && (
            <fieldset className="space-y-10">
              <legend data-step-title tabIndex={-1} className="display h-sm mb-8 outline-none">
                Fortell litt om den
              </legend>
              <div className="grid gap-6 sm:grid-cols-3">
                {field("bra", "Bruksareal (m²) — valgfritt", { inputMode: "numeric", placeholder: "120" })}
                <label className="block">
                  <span className="label text-sea/60">Soverom</span>
                  <select className="field" value={d.soverom} onChange={(e) => up("soverom", e.target.value)}>
                    <option value="">Velg</option>
                    {["1", "2", "3", "4", "5", "6+"].map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </label>
                {field("byggear", "Byggeår — valgfritt", { inputMode: "numeric", maxLength: 4, placeholder: "1985" })}
              </div>
              <div>
                <p className="label mb-4 text-sea/60">Standard</p>
                {radios("standard", STANDARD, "sm:grid-cols-4")}
                {err("standard")}
              </div>
            </fieldset>
          )}

          {step === 3 && (
            <fieldset className="space-y-10">
              <legend data-step-title tabIndex={-1} className="display h-sm mb-8 outline-none">
                Når tenker du å selge?
              </legend>
              <div>
                {radios("tidspunkt", TIDSPUNKT)}
                {err("tidspunkt")}
              </div>
              <div>
                <p className="label mb-4 text-sea/60">Foretrukket kontor</p>
                {radios("kontor", ["Larvik", "Stavern", "Uansett"], "grid-cols-3")}
              </div>
              <label className="block">
                <span className="label text-sea/60">Noe vi bør vite? — valgfritt</span>
                <textarea className="field min-h-24 resize-y" value={d.melding} onChange={(e) => up("melding", e.target.value)} />
              </label>
            </fieldset>
          )}

          {step === 4 && (
            <fieldset className="space-y-8">
              <legend data-step-title tabIndex={-1} className="display h-sm mb-8 outline-none">
                Hvordan når vi deg?
              </legend>
              {field("navn", "Navn", { autoComplete: "name" })}
              <div className="grid gap-6 sm:grid-cols-2">
                {field("telefon", "Telefon", { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "900 00 000" })}
                {field("epost", "E-post", { type: "email", autoComplete: "email" })}
              </div>
              <label className="flex cursor-pointer items-start gap-4 text-sm text-sea/75">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 accent-[#b08d57]"
                  checked={d.samtykke}
                  onChange={(e) => up("samtykke", e.target.checked)}
                  aria-invalid={!!errors.samtykke}
                  aria-describedby={errors.samtykke ? "err-samtykke" : undefined}
                />
                <span>
                  Jeg godtar at Leinæs & Partners kontakter meg om verdivurderingen og behandler opplysningene i tråd med{" "}
                  <Link href="/personvern" className="link-brass">
                    personvernerklæringen
                  </Link>
                  .
                </span>
              </label>
              {err("samtykke")}
              {status === "error" && (
                <p role="alert" className="text-sm text-[#a2462c]">
                  Noe gikk galt. Prøv igjen, eller ring oss på 33 13 52 50.
                </p>
              )}
            </fieldset>
          )}
        </div>

        <div className="mt-12 flex items-center justify-between gap-4 border-t border-sea/15 pt-8">
          <button
            type="button"
            onClick={() => go(step - 1)}
            className={`label link-brass text-sea ${step === 0 ? "invisible" : ""}`}
          >
            ← Tilbake
          </button>
          {step < STEPS.length - 1 ? (
            <Button type="button" variant="sea" onClick={next}>
              Neste
            </Button>
          ) : (
            <Button type="submit" variant="brass" disabled={status === "sending"}>
              {status === "sending" ? "Sender …" : "Send forespørsel"}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
