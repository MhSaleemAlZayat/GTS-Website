import { notFound } from "next/navigation";
import { isValidLocale, Locale, LOCALES } from "@/lib/i18n";
import { CATALOG_DATA } from "@/content/catalogData";
import { ProductDetailClient } from "@/components/products/ProductDetailClient";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    CATALOG_DATA[locale].products.map((p) => ({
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
  const catalog = CATALOG_DATA[locale];

  const product = catalog.products.find(
    (p) => p.slug === slug && p.category === category
  );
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
      <FinalCtaSection locale={locale} />
    </>
  );
}
