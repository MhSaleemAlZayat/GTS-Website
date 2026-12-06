import { isValidLocale, Locale } from "@/lib/i18n";
import { PA_CATALOG } from "@/content/catalog";
import { InspirationClient } from "@/components/inspiration/InspirationClient";
import { FinalCta } from "@/components/layout/FinalCta";

export default async function InspirationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";

  return (
    <>
      <InspirationClient locale={locale} articles={PA_CATALOG[locale].articles} />
      <FinalCta locale={locale} />
    </>
  );
}
