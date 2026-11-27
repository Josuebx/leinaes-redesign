"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";

const EMNER = ["Kjøpe bolig", "Selge bolig", "Hytte & fritid", "Nybygg / prosjekt", "Annet"];

export default function KontaktSkjema() {
  const [f, setF] = useState({ navn: "", epost: "", telefon: "", emne: EMNER[0], kontor: "Uansett", melding: "", samtykke: false });
  const [err, setErr] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (f.navn.trim().length < 2) x.navn = "Skriv inn navnet ditt.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.epost.trim())) x.epost = "Oppgi en gyldig e-postadresse.";
    if (f.melding.trim().length < 5) x.melding = "Skriv en kort melding.";
    if (!f.samtykke) x.samtykke = "Du må godta at vi kontakter deg.";
    setErr(x);
    if (Object.keys(x).length) return;
    setStatus("sending");
    try {
      const r = await fetch("/api/verdivurdering", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, skjema: "kontakt" }),
      });
      if (!r.ok) throw new Error();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done")
    return (
      <div role="status" className="py-12">
        <p className="display h-md">Takk for meldingen.</p>
        <p className="mt-4 max-w-md text-white/70">Vi svarer deg så snart vi kan.</p>
      </div>
    );

  const msg = (k: string) =>
    err[k] ? (
      <p id={`e-${k}`} role="alert" className="mt-2 text-sm text-[#e7a08a]">
        {err[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={submit} noValidate className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="label text-white/55">Navn</span>
          <input
            className="field field-dark"
            autoComplete="name"
            value={f.navn}
            onChange={(e) => setF({ ...f, navn: e.target.value })}
            aria-invalid={!!err.navn}
            aria-describedby={err.navn ? "e-navn" : undefined}
          />
          {msg("navn")}
        </label>
        <label className="block">
          <span className="label text-white/55">Telefon — valgfritt</span>
          <input className="field field-dark" type="tel" autoComplete="tel" value={f.telefon} onChange={(e) => setF({ ...f, telefon: e.target.value })} />
        </label>
      </div>
      <label className="block">
        <span className="label text-white/55">E-post</span>
        <input
          className="field field-dark"
          type="email"
          autoComplete="email"
          value={f.epost}
          onChange={(e) => setF({ ...f, epost: e.target.value })}
          aria-invalid={!!err.epost}
          aria-describedby={err.epost ? "e-epost" : undefined}
        />
        {msg("epost")}
      </label>
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="label text-white/55">Hva gjelder det?</span>
          <select className="field field-dark [&>option]:text-sea" value={f.emne} onChange={(e) => setF({ ...f, emne: e.target.value })}>
            {EMNER.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="label text-white/55">Kontor</span>
          <select className="field field-dark [&>option]:text-sea" value={f.kontor} onChange={(e) => setF({ ...f, kontor: e.target.value })}>
            {["Uansett", "Larvik", "Stavern"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="block">
        <span className="label text-white/55">Melding</span>
        <textarea
          className="field field-dark min-h-32 resize-y"
          value={f.melding}
          onChange={(e) => setF({ ...f, melding: e.target.value })}
          aria-invalid={!!err.melding}
          aria-describedby={err.melding ? "e-melding" : undefined}
        />
        {msg("melding")}
      </label>
      <label className="flex cursor-pointer items-start gap-4 text-sm text-white/70">
        <input
          type="checkbox"
          className="mt-0.5 h-4 w-4 accent-[#b08d57]"
          checked={f.samtykke}
          onChange={(e) => setF({ ...f, samtykke: e.target.checked })}
          aria-invalid={!!err.samtykke}
        />
        <span>
          Jeg godtar at Leinæs & Partners lagrer opplysningene for å svare på henvendelsen, jf.{" "}
          <Link href="/personvern" className="link-brass">
            personvernerklæringen
          </Link>
          .
        </span>
      </label>
      {msg("samtykke")}
      {status === "error" && (
        <p role="alert" className="text-sm text-[#e7a08a]">
          Noe gikk galt. Prøv igjen, eller send e-post til post@leinaes.no.
        </p>
      )}
      <Button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sender …" : "Send melding"}
      </Button>
    </form>
  );
}
