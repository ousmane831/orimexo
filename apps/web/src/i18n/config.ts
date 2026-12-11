export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Texte disponible dans chaque langue du site. */
export type Localized<T = string> = Record<Locale, T>;

/** Construit une adresse interne préfixée par la langue : href("fr", "/metiers") → "/fr/metiers". */
export const href = (lang: Locale, path = "/") =>
  `/${lang}${path === "/" ? "" : path}`;
