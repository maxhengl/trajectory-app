import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";

export default function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("home");

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="font-display text-5xl sm:text-6xl">{t("title")}</h1>
      <p className="max-w-md text-lg text-[var(--foreground)]/70">
        {t("subtitle")}
      </p>
      <code className="rounded-md border border-[var(--foreground)]/15 px-3 py-1 text-sm">
        {t("stack")}
      </code>
    </main>
  );
}
