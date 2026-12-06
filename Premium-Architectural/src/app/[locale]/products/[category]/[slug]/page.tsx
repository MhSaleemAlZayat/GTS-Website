import { notFound } from "next/navigation";
import { isValidLocale, Locale, LOCALES } from "@/lib/i18n";
import { PA_CATALOG } from "@/content/catalog";
import { ProductDetailClient } from "@/components/products/ProductDetailClient";
import { FinalCta } from "@/components/layout/FinalCta";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PA_CATALOG[locale].products.map((p) => ({
      locale,
      category: p.category,
      slug: p.slug,
    }))
  );
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; category: string; slug: string }>;
}) {
  const { locale: raw, category, slug } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const catalog = PA_CATALOG[locale];
  const product = catalog.products.find((p) => p.category === category && p.slug === slug);
  if (!product) notFound();

  const catObj = catalog.categories.find((c) => c.slug === product.category);
  const relatedProjects = catalog.projects.filter((pr) =>
    product.relatedProjectSlugs.includes(pr.slug)
  );
  const relatedProducts = catalog.products.filter((pr) =>
    product.relatedProductSlugs.includes(pr.slug)
  );

  return (
    <>
      <ProductDetailClient
        locale={locale}
        product={product}
        categoryTitle={catObj?.title ?? category}
        relatedProjects={relatedProjects}
        relatedProducts={relatedProducts}
      />
      <FinalCta locale={locale} />
    </>
  );
}
