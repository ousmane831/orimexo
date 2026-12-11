import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { company } from "@/content/company";
import { metiers } from "@/content/metiers";

const paths = [
  "",
  "/le-groupe",
  "/metiers",
  ...metiers.map((m) => `/metiers/${m.slug}`),
  "/secteurs",
  "/groupes-internationaux",
  "/engagements",
  "/carrieres",
  "/contact",
  "/devis",
  "/mentions-legales",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${company.website}/fr${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, `${company.website}/${l}${path}`])),
    },
  }));
}
