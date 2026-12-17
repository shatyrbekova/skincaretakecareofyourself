"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { locales, type Locale } from "@/i18n/routing";

// Nomi scritti nella propria lingua, così si riconoscono anche senza capire l'interfaccia.
const LABELS: Record<Locale, string> = { it: "Italiano", ru: "Русский", en: "English" };

export default function LanguageSwitcher() {
  const t = useTranslations("header");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();

  function cambiaLingua(next: string) {
    // replace con { locale } cambia lingua e salva la preferenza nel cookie.
    startTransition(() => router.replace(pathname, { locale: next as Locale }));
  }

  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="sr-only">{t("language")}</span>
      <select
        value={locale}
        disabled={pending}
        onChange={(e) => cambiaLingua(e.target.value)}
        className="rounded-lg border border-line bg-card px-3 py-1.5 text-ink"
      >
        {locales.map((l) => (
          <option key={l} value={l}>{LABELS[l]}</option>
        ))}
      </select>
    </label>
  );
}
