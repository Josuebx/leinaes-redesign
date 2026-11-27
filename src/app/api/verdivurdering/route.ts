import { NextResponse } from "next/server";

/**
 * Mottar verdivurderinger og kontaktskjema.
 * TODO før lansering: send videre til megler-e-post (f.eks. Resend) eller CRM (Vitec/Webmegler).
 * I dag valideres og logges forespørselen (synlig i Vercel → Logs).
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Ugyldig forespørsel" }, { status: 400 });
  }
  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  if (str("navn").length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str("epost")) || body.samtykke !== true) {
    return NextResponse.json({ ok: false, error: "Mangler påkrevde felt" }, { status: 422 });
  }
  console.log("[skjema]", JSON.stringify({ ...body, mottatt: new Date().toISOString() }));
  return NextResponse.json({ ok: true });
}
