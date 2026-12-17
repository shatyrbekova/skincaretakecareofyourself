import { defineRouting } from "next-intl/routing";

export const locales = ["it", "ru", "en"] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  // Se la lingua del browser non è it, ru o en, si usa l'inglese.
  defaultLocale: "en",
  // Legge Accept-Language alla prima visita; dopo, vince il cookie NEXT_LOCALE
  // che next-intl salva quando l'utente cambia lingua.
  localeDetection: true,
});
