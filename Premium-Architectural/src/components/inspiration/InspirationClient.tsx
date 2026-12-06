"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, ArrowLeft } from "lucide-react";
import { Locale, localeHref } from "@/lib/i18n";
import { ArticleItem } from "@/content/types";

export function InspirationClient({
  locale,
  articles,
}: {
  locale: Locale;
  articles: ArticleItem[];
}) {
  const isRtl = locale === "ar";
  const Arrow = isRtl ? ArrowLeft : ArrowRight;
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");

  const categories = ["all", ...Array.from(new Set(articles.map((a) => a.category)))];
  const filtered = articles.filter((a) => {
    const matchCat = cat === "all" || a.category === cat;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  return (
    <div className="bg-[#F7F5F0] text-[#25272A]">
      <section className="bg-white border-b border-[#E5E1D9] py-14 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-5">
          <p className="arch-label text-[#B99A67]">
            {isRtl ? "مركز المعرفة والإلهام" : "ARCHITECTURAL KNOWLEDGE CENTER"}
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-semibold">
            {isRtl ? "الإلهام والمعرفة المعمارية" : "Blog & Design Inspiration"}
          </h1>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-3">
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] border cursor-pointer ${
                    cat === c
                      ? "bg-[#25272A] text-white border-[#25272A]"
                      : "bg-[#F7F5F0] text-[#25272A] border-[#E5E1D9] hover:border-[#B99A67]"
                  }`}
                >
                  {c === "all" ? (isRtl ? "الكل" : "All Topics") : c}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#77736D] absolute top-1/2 -translate-y-1/2 start-3.5" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isRtl ? "ابحث في المقالات..." : "Search articles..."}
                className="w-full bg-[#F7F5F0] border border-[#E5E1D9] ps-10 pe-4 py-2.5 text-sm focus:border-[#B99A67] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {filtered.map((art) => (
              <Link
                key={art.slug}
                href={localeHref(locale, `/inspiration/${art.slug}`)}
                className="group bg-white border border-[#E5E1D9] hover:border-[#B99A67] transition-colors flex flex-col"
              >
                <div className="overflow-hidden aspect-[16/10]">
                  <img src={art.image} alt={art.title} className="w-full h-full object-cover pa-img-hover" />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#77736D]">
                      <span className="font-semibold text-[#B99A67]">{art.category}</span>
                      <span>{art.readTime}</span>
                    </div>
                    <h2 className="font-heading text-xl font-semibold group-hover:text-[#B99A67]">{art.title}</h2>
                    <p className="text-sm text-[#77736D] leading-relaxed">{art.excerpt}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#25272A]">
                    <span>{isRtl ? "اقرأ المقال" : "Read Article"}</span>
                    <Arrow className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
