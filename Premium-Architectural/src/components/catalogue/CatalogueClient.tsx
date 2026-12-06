"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, Search, Check } from "lucide-react";
import { Locale, localeHref } from "@/lib/i18n";
import { CatalogueItem, ProductItem } from "@/content/types";
import { PaButton } from "@/components/ui/Primitives";

export function CatalogueClient({
  locale,
  catalogues,
  products,
}: {
  locale: Locale;
  catalogues: CatalogueItem[];
  products: ProductItem[];
}) {
  const isRtl = locale === "ar";
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState("");
  const current = catalogues[active];

  const filteredProducts = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.shortDescription.toLowerCase().includes(query.toLowerCase())
      )
    : products;

  const downloadPdfSummary = (item: CatalogueItem) => {
    const content = [
      `GTS – Global Trading Services | ${item.title}`,
      `${item.edition} (${item.pages})`,
      "",
      item.summary,
      "",
      ...item.highlights.map((h) => `- ${h}`),
      "",
      "Contact: info@gts-eg.com | +2 010 133 63 881 | https://gts-eg.com/",
    ].join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${item.id}-specification.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#F7F5F0] text-[#25272A]">
      {/* Warm Beige Header Band */}
      <section className="bg-[#D8CBB8]/55 border-b border-[#E5E1D9] py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-4">
          <p className="arch-label text-[#B99A67]">
            {isRtl ? "معرض الكتالوج الرقمي" : "DIGITAL PRODUCT SHOWROOM"}
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-semibold">
            {isRtl ? "كتالوج GTS المعماري" : "GTS Product Catalogue"}
          </h1>
          <p className="text-sm sm:text-base text-[#77736D] max-w-2xl">
            {isRtl
              ? "استعرض الإصدارات المتخصصة، وابحث في مواصفات المنتجات، وحمّل ملخصات المواصفات الفنية."
              : "Browse curated catalogue editions, preview specification spreads, search product data, and download summaries."}
          </p>
        </div>
      </section>

      {/* Interactive Preview */}
      <section className="py-16 border-b border-[#E5E1D9] bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {catalogues.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActive(i)}
                className={`text-start p-5 border transition-colors cursor-pointer ${
                  i === active
                    ? "bg-[#F7F5F0] border-[#B99A67]"
                    : "bg-white border-[#E5E1D9] hover:border-[#25272A]/40"
                }`}
              >
                <span className="text-[11px] font-semibold uppercase text-[#B99A67]">{c.edition}</span>
                <p className="mt-1 font-heading text-base font-semibold text-[#25272A]">{c.category}</p>
                <span className="text-xs text-[#77736D]">{c.pages}</span>
              </button>
            ))}
          </div>

          <div className="bg-[#F7F5F0] border border-[#E5E1D9] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 bg-white p-3 border border-[#E5E1D9]">
              <img src={current.image} alt={current.title} className="w-full aspect-[4/3] object-cover" />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center justify-between text-xs text-[#77736D] border-b border-[#E5E1D9] pb-3">
                <span className="font-semibold text-[#B99A67] uppercase">{current.edition}</span>
                <span>{current.pages}</span>
              </div>
              <h2 className="font-heading text-3xl font-semibold">{current.title}</h2>
              <p className="text-sm sm:text-base text-[#77736D] leading-relaxed">{current.summary}</p>
              <ul className="space-y-2.5 text-sm">
                {current.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#B99A67] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div id="download" className="pt-3 flex flex-wrap gap-3">
                <PaButton onClick={() => downloadPdfSummary(current)} variant="charcoal">
                  <Download className="w-4 h-4" />
                  <span>{isRtl ? "تحميل ملف المواصفات" : "Download PDF Summary"}</span>
                </PaButton>
                <PaButton href={localeHref(locale, "/contact#quote")} variant="outline-dark">
                  {isRtl ? "طلب نسخة مطبوعة" : "Request Printed Catalogue"}
                </PaButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Searchable Product Index */}
      <section className="py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="arch-label text-[#B99A67]">
                {isRtl ? "فهرس المنتجات القابل للبحث" : "SEARCHABLE PRODUCT INDEX"}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold mt-1">
                {isRtl ? "ابحث في أنظمة GTS" : "Search Specifications"}
              </h2>
            </div>
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-[#77736D] absolute top-1/2 -translate-y-1/2 start-3.5" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isRtl ? "ابحث بالاسم أو الخامة..." : "Search by system or material..."}
                className="w-full bg-white border border-[#E5E1D9] ps-10 pe-4 py-2.5 text-sm focus:border-[#B99A67] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((p) => (
              <Link
                key={p.slug}
                href={localeHref(locale, `/products/${p.category}/${p.slug}`)}
                className="bg-white border border-[#E5E1D9] hover:border-[#B99A67] p-6 space-y-2 transition-colors block"
              >
                <h3 className="font-heading text-lg font-semibold text-[#25272A]">{p.name}</h3>
                <p className="text-xs text-[#77736D] leading-relaxed">{p.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
