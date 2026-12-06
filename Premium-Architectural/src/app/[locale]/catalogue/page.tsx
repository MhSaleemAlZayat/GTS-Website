import { isValidLocale, Locale } from "@/lib/i18n";
import { PA_CATALOG } from "@/content/catalog";
import { CatalogueClient } from "@/components/catalogue/CatalogueClient";
import { FinalCta } from "@/components/layout/FinalCta";

export default async function CataloguePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const catalog = PA_CATALOG[locale];

  return (
    <>
      <CatalogueClient
        locale={locale}
        catalogues={catalog.catalogues}
        products={catalog.products}
      />
      <FinalCta locale={locale} />
    </>
  );
}
