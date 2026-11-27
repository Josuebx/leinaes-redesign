import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Cursor from "@/components/ui/Cursor";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Leinæs & Partners — Eiendomsmegler i Larvik og Stavern",
    template: "%s · Leinæs & Partners",
  },
  description:
    "Larviks eldste meglerfirma og eneste meglerkontor i Stavern. Vi selger boliger, nybygg, prosjekter og hytter ved sjøen i Larvik, Stavern og Vestfold. Bestill gratis verdivurdering.",
  keywords: [
    "eiendomsmegler Larvik",
    "eiendomsmegler Stavern",
    "hyttemegler",
    "hytte til salgs Larvik",
    "hytte Stavern",
    "verdivurdering Larvik",
    "bolig til salgs Larvik",
    "Leinæs & Partners",
    "&Partners",
  ],
  openGraph: {
    type: "website",
    locale: "nb_NO",
    siteName: "Leinæs & Partners",
    images: [
      {
        url: "https://images.unsplash.com/photo-1494791368093-85217fbbf8de?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "Kysten i Vestfold",
      },
    ],
  },
  alternates: { canonical: "/" },
  // Preview: ikke indekser før lansering
  robots: process.env.VERCEL_ENV === "production" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0e1a22" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nb" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <JsonLd />
      </head>
      <body>
        <a href="#innhold" className="label fixed left-4 top-4 z-[100] -translate-y-24 bg-brass px-4 py-3 text-white focus:translate-y-0">
          Hopp til innhold
        </a>
        <SmoothScroll />
        <Header />
        <main id="innhold">{children}</main>
        <Footer />
        <Cursor />
        {/* CTA fijo en móvil */}
        <Link
          href="/selge#verdivurdering"
          className="btn btn-solid fixed inset-x-4 bottom-4 z-40 justify-center shadow-[0_10px_40px_rgba(14,26,34,0.35)] sm:hidden"
        >
          <span>Gratis verdivurdering</span>
          <span className="btn-arrow" aria-hidden />
        </Link>
      </body>
    </html>
  );
}
