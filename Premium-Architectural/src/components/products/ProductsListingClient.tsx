"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Locale, localeHref } from "@/lib/i18n";
import { CategoryItem, CategorySlug, ProductItem } from "@/content/types";
import { SampleTag } from "@/components/ui/Primitives";

export function ProductsListingClient({
  locale,
  categories,
  products,
  initialCategory = "all",
}: {
  locale: Locale;
  categories: CategoryItem[];
  products: ProductItem[];
  initialCategory?: CategorySlug | "all";
}) {
  const isRtl = locale === "ar";
  const Arrow = isRtl ? ArrowLeft : ArrowRight;
  const [selected, setSelected] = useState<CategorySlug | "all">(initialCategory);

  const visible =
    selected === "all"
      ? products
      : products.filter((p) => p.category === selected);

  const activeCategory = categories.find((c) => c.slug === selected);

  return (
    <div className="bg-[#F7F5F0] text-[#25272A]">
      {/* Light Hero + Breadcrumb */}
      <section className="bg-white border-b border-[#E5E1D9] py-14 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs text-[#77736D] flex items-center gap-2">
            <Link href={localeHref(locale, "/")} className="hover:text-[#25272A]">
              {isRtl ? "الرئيسية" : "Home"}
            </Link>
            <span>/</span>
            <span className="text-[#25272A] font-medium">
              {activeCategory ? activeCategory.title : isRtl ? "المنتجات والحلول" : "Products & Solutions"}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <p className="arch-label text-[#B99A67]">
              {isRtl ? "كتالوج المنتجات المعمارية" : "ARCHITECTURAL SOLUTIONS"}
            </p>
            <SampleTag locale={locale} />
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-semibold text-[#25272A]">
            {activeCategory
              ? activeCategory.title
              : isRtl
              ? "اكتشف حلولنا المعمارية"
              : "Discover Our Architectural Solutions"}
          </h1>
          <p className="text-sm sm:text-base text-[#77736D] max-w-2xl leading-relaxed">
            {activeCategory
              ? activeCategory.description
              : isRtl
              ? "تصفح أنظمة الأسقف والجدران والأرضيات والحلول الصوتية المصممة للمشاريع السكنية والتجارية."
              : "Explore ceiling systems, decorative wall finishes, flooring, and acoustic assemblies engineered for modern interiors."}
          </p>

          {/* Filter Pills */}
          <div className="pt-3 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setSelected("all")}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                selected === "all"
                  ? "bg-[#25272A] text-white border-[#25272A]"
                  : "bg-[#F7F5F0] text-[#25272A] border-[#E5E1D9] hover:border-[#B99A67]"
              }`}
            >
              {isRtl ? "الكل" : "All Solutions"}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelected(cat.slug)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                  selected === cat.slug
                    ? "bg-[#25272A] text-white border-[#25272A]"
                    : "bg-[#F7F5F0] text-[#25272A] border-[#E5E1D9] hover:border-[#B99A67]"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3-col Desktop / 2-col Tablet / 1-col Mobile Product Grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visible.map((prod) => {
              const cat = categories.find((c) => c.slug === prod.category);
              return (
                <Link
                  key={prod.slug}
                  href={localeHref(locale, `/products/${prod.category}/${prod.slug}`)}
                  className="group bg-white border border-[#E5E1D9] hover:border-[#B99A67] transition-colors flex flex-col"
                >
                  <div className="overflow-hidden aspect-[4/3] bg-[#F7F5F0]">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-cover pa-img-hover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B99A67]">
                        {cat?.title}
                      </p>
                      <h2 className="font-heading text-xl font-semibold text-[#25272A] group-hover:text-[#B99A67] transition-colors">
                        {prod.name}
                      </h2>
                      <p className="text-sm text-[#77736D] leading-relaxed">
                        {prod.shortDescription}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#25272A] pt-2 border-t border-[#E5E1D9]">
                      <span>{isRtl ? "استكشف المنتج" : "Explore Product"}</span>
                      <Arrow className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
