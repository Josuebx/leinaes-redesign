import { firma, kontorer } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

/** Lokal SEO: RealEstateAgent med begge kontorer (Larvik + Stavern). */
export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${SITE_URL}/#org`,
    name: firma.navn,
    legalName: firma.juridiskNavn,
    slogan: firma.slagord,
    url: SITE_URL,
    email: firma.epost,
    telephone: "+47" + firma.telefon.replace(/\s/g, ""),
    taxID: firma.orgnr.replace(/\s/g, ""),
    areaServed: ["Larvik", "Stavern", "Helgeroa", "Nevlunghavn", "Tjølling", "Brunlanes", "Vestfold"],
    parentOrganization: { "@type": "Organization", name: "&Partners", url: firma.kjedeUrl },
    department: kontorer.map((k) => ({
      "@type": "RealEstateAgent",
      name: `${firma.navn}, ${k.navn}`,
      telephone: "+47" + k.telefon.replace(/\s/g, ""),
      email: k.epost,
      address: {
        "@type": "PostalAddress",
        streetAddress: k.gate,
        postalCode: k.postnr,
        addressLocality: k.sted,
        addressCountry: "NO",
      },
      openingHours: "Mo-Fr 08:00-16:00",
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
