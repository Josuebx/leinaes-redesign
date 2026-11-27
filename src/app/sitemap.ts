import type { MetadataRoute } from "next";
import { listings } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/kjope", "/selge", "/hytte-og-fritid", "/kontorer", "/meglere", "/om-oss", "/kontakt", "/personvern"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.8 })),
    ...listings.map((l) => ({ url: `${SITE_URL}/kjope/${l.slug}`, changeFrequency: "daily" as const, priority: 0.6 })),
  ];
}
