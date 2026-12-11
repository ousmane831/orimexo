import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Montserrat } from "next/font/google";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { company } from "@/content/company";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { QuickActions } from "@/components/layout/QuickActions";
import "../globals.css";

const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });

export const viewport: Viewport = {
  themeColor: "#f7f2e8",
};

export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getDictionary();
  return {
    metadataBase: new URL(company.website),
    title: { default: t.meta.title, template: `%s · ${company.brand}` },
    description: t.meta.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { fr: "/fr", en: "/en", "x-default": "/fr" },
    },
    openGraph: {
      type: "website",
      siteName: company.brand,
      locale: locale === "fr" ? "fr_SN" : "en_US",
      images: [{ url: "/images/hall-orimexo.jpg", width: 1672, height: 941, alt: t.home.heroImageAlt }],
    },
  };
}

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { t, locale } = await getDictionary();

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.legalName,
    alternateName: company.brand,
    slogan: company.tagline,
    url: company.website,
    email: company.email,
    telephone: company.phones.map((p) => p.display),
    address: {
      "@type": "PostalAddress",
      streetAddress: company.headOffice.lines[0],
      addressLocality: "Diamniadio",
      addressCountry: "SN",
    },
    founder: { "@type": "Person", name: company.ceo },
  };

  return (
    <html lang={locale} className={`${cinzel.variable} ${cormorant.variable} ${montserrat.variable}`}>
      <body>
        <Header lang={locale} nav={t.nav} />
        <main id="contenu">{children}</main>
        <Footer lang={locale} t={t} />
        <QuickActions lang={locale} t={t} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
      </body>
    </html>
  );
}
