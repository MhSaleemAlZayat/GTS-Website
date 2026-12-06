import { isValidLocale, Locale } from "@/lib/i18n";
import { PA_CATALOG } from "@/content/catalog";
import { ProductsListingClient } from "@/components/products/ProductsListingClient";
import { FinalCta } from "@/components/layout/FinalCta";

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const catalog = PA_CATALOG[locale];

  return (
    <>
      <ProductsListingClient
        locale={locale}
        categories={catalog.categories}
        products={catalog.products}
      />
      <FinalCta locale={locale} />
    </>
  );
}
