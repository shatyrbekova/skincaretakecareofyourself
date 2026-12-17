import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";

const FEATURES = ["catalog", "search", "quiz", "reviews"] as const;

export default function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("home");

  return (
    <>
      <section className="py-12">
        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">{t("title")}</h1>
        <p className="mt-4 max-w-xl text-lg text-soft">{t("subtitle")}</p>
      </section>
      <ul className="grid gap-4 sm:grid-cols-2">
        {FEATURES.map((key) => (
          <li key={key} className="rounded-2xl bg-card p-5">
            <h2 className="font-bold">{t(`features.${key}.title`)}</h2>
            <p className="mt-1 text-soft">{t(`features.${key}.text`)}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
