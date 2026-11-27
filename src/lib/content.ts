import listingsData from "../../content/listings.json";
import meglereData from "../../content/meglere.json";
import kontorerData from "../../content/kontorer.json";
import type { ImageKey } from "./images";

export type Kategori = "larvik" | "stavern" | "hytte" | "nybygg";

export type Listing = {
  slug: string;
  demo: boolean;
  status: string;
  tittel: string;
  adresse: string;
  omrade: string;
  by: string;
  kategorier: Kategori[];
  boligtype: string;
  eieform: string;
  prisantydning: number;
  omkostninger: number;
  felleskost: number | null;
  kommunaleAvg: number | null;
  bra: number;
  soverom: number;
  rom: number;
  byggear: number;
  tomt: number | null;
  energimerking: string;
  bilder: ImageKey[];
  beskrivelse: string[];
  fasiliteter: string[];
  visninger: { dato: string; fra: string; til: string }[];
  megler: string;
  finn: string;
};

export type Megler = {
  slug: string;
  navn: string;
  tittel: string;
  telefon: string;
  epost: string | null;
  kontorer: string[];
  bilde: string | null;
  verifiser?: boolean;
};

export type Kontor = {
  slug: string;
  navn: string;
  gate: string;
  postnr: string;
  sted: string;
  telefon: string;
  epost: string;
  apningstider: { dager: string; tid: string }[];
  bilde: ImageKey;
  ingress: string;
};

export const listings = listingsData.listings as Listing[];
export const meglere = meglereData.meglere as Megler[];
export const kontorer = kontorerData.kontorer as Kontor[];
export const firma = kontorerData.firma;

export const KATEGORIER: { key: Kategori; label: string }[] = [
  { key: "larvik", label: "Larvik" },
  { key: "stavern", label: "Stavern" },
  { key: "hytte", label: "Hytte" },
  { key: "nybygg", label: "Nybygg" },
];

export const getListing = (slug: string) => listings.find((l) => l.slug === slug);
export const getMegler = (slug: string) => meglere.find((m) => m.slug === slug);
export const listingsByMegler = (slug: string) => listings.filter((l) => l.megler === slug);

export const kr = (n: number) =>
  new Intl.NumberFormat("nb-NO", { maximumFractionDigits: 0 }).format(n).replace(/ /g, " ") + " kr";

export const tel = (t: string) => `tel:+47${t.replace(/\s/g, "")}`;

export const initials = (navn: string) =>
  navn
    .split(" ")
    .filter((p) => /^[A-ZÆØÅ]/.test(p))
    .map((p) => p[0])
    .filter((_, i, a) => i === 0 || i === a.length - 1)
    .join("");

export const datoLang = (iso: string) =>
  new Intl.DateTimeFormat("nb-NO", { weekday: "long", day: "numeric", month: "long" }).format(new Date(iso));
