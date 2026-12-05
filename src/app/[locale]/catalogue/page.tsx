import { isValidLocale, Locale } from "@/lib/i18n";
import { CATALOG_DATA } from "@/content/catalogData";
import { InteractiveCatalogueClient } from "@/components/catalogue/InteractiveCatalogueClient";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default async function CataloguePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const spreads = CATALOG_DATA[locale].catalogueSpreads;

  return (
    <>
      <InteractiveCatalogueClient locale={locale} spreads={spreads} />
      <FinalCtaSection locale={locale} />
    </>
  );
}
