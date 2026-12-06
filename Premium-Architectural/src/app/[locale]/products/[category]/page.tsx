import { notFound } from "next/navigation";
import { isValidLocale, Locale, LOCALES } from "@/lib/i18n";
import { PA_CATALOG } from "@/content/catalog";
import { CategorySlug } from "@/content/types";
import { ProductsListingClient } from "@/components/products/ProductsListingClient";
import { FinalCta } from "@/components/layout/FinalCta";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PA_CATALOG[locale].categories.map((c) => ({ locale, category: c.slug }))
  );
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale: raw, category } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const catalog = PA_CATALOG[locale];
  const exists = catalog.categories.some((c) => c.slug === category);
  if (!exists) notFound();

  return (
    <>
      <ProductsListingClient
        locale={locale}
        categories={catalog.categories}
        products={catalog.products}
        initialCategory={category as CategorySlug}
      />
      <FinalCta locale={locale} />
    </>
  );
}
