import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { isValidLocale, Locale, LOCALES, localeHref } from "@/lib/i18n";
import { CATALOG_DATA } from "@/content/catalogData";
import { SITE_COPY } from "@/content/uiCopy";
import { SampleNotice } from "@/components/ui/ArchIcons";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    CATALOG_DATA[locale].categories.map((c) => ({
      locale,
      category: c.slug,
    }))
  );
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale: raw, category: catSlug } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const isRtl = locale === "ar";
  const catalog = CATALOG_DATA[locale];
  const copy = SITE_COPY[locale];
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;

  const category = catalog.categories.find((c) => c.slug === catSlug);
  if (!category) notFound();

  const products = catalog.products.filter((p) => p.category === category.slug);

  return (
    <div className="bg-[#F2EEE6] text-[#17191C]">
      <section className="pt-32 pb-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Link
            href={localeHref(locale, "/products")}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#77736D] hover:text-[#17191C] mb-10"
          >
            <BackArrow className="w-3.5 h-3.5" />
            <span>{copy.pages.productDetail.backToProducts}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-14 border-b border-[#17191C]/12 mb-14">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <p className="micro-label text-[#B99A67]">{copy.solutions.label}</p>
                <SampleNotice locale={locale} />
              </div>
              <h1 className="font-editorial text-4xl sm:text-6xl font-light leading-[1.08]">
                {category.title}
              </h1>
              <p className="text-base text-[#77736D] leading-relaxed max-w-2xl">
                {category.description}
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap gap-2 lg:justify-end">
              {catalog.categories.map((c) => (
                <Link
                  key={c.slug}
                  href={localeHref(locale, `/products/${c.slug}`)}
                  className={`px-4 py-2 text-xs border transition-colors ${
                    c.slug === category.slug
                      ? "bg-[#17191C] text-white border-[#17191C]"
                      : "bg-white text-[#77736D] border-[#D8CBB8] hover:border-[#B99A67] hover:text-[#17191C]"
                  }`}
                >
                  {c.shortTitle}
                </Link>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {products.map((prod) => (
              <Link
                key={prod.slug}
                href={localeHref(locale, `/products/${prod.category}/${prod.slug}`)}
                className="group block bg-white border border-[#D8CBB8]/80 overflow-hidden"
              >
                <div className="overflow-hidden aspect-[16/10] bg-[#17191C]">
                  <img
                    src={prod.heroImage}
                    alt={prod.name}
                    className="w-full h-full object-cover arch-image-zoom"
                  />
                </div>
                <div className="p-8 space-y-4">
                  <h2 className="font-editorial text-3xl font-light group-hover:text-[#B99A67] transition-colors">
                    {prod.name}
                  </h2>
                  <p className="text-sm text-[#77736D] leading-relaxed">
                    {prod.subtitle}
                  </p>
                  <div className="pt-2 flex items-center justify-between border-t border-[#17191C]/8">
                    <span className="text-xs text-[#77736D]">
                      {prod.materialsAndFinishes.length}{" "}
                      {isRtl ? "تشطيبات متاحة" : "Finishes Available"}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#17191C] group-hover:text-[#B99A67]">
                      <span>{copy.solutions.exploreLabel}</span>
                      <ForwardArrow className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection locale={locale} />
    </div>
  );
}
