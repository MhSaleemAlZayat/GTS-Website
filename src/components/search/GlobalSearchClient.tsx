"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Locale, localeHref } from "@/lib/i18n";
import { SITE_COPY } from "@/content/uiCopy";
import { CATALOG_DATA } from "@/content/catalogData";

export function GlobalSearchClient({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale].pages.searchPage;
  const catalog = CATALOG_DATA[locale];
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const matchedProducts = q
    ? catalog.products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
    : catalog.products;

  const matchedProjects = q
    ? catalog.projects.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.sectorLabel.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q)
      )
    : catalog.projects;

  const matchedArticles = q
    ? catalog.articles.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q)
      )
    : catalog.articles;

  const totalMatches =
    matchedProducts.length + matchedProjects.length + matchedArticles.length;

  return (
    <div className="bg-[#F2EEE6] text-[#17191C] pt-32 pb-28 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl space-y-5 mb-12">
          <p className="micro-label text-[#B99A67]">{copy.eyebrow}</p>
          <h1 className="font-editorial text-4xl sm:text-6xl font-light leading-[1.1]">
            {copy.title}
          </h1>
          <div className="relative pt-2">
            <Search
              className="w-5 h-5 text-[#77736D] absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none"
              strokeWidth={1.5}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.placeholder}
              aria-label={copy.title}
              className="w-full bg-white border border-[#17191C]/20 ps-12 pe-5 py-4 text-base text-[#17191C] placeholder:text-[#77736D]/70 focus:border-[#B99A67] focus:outline-none"
            />
          </div>
          {!q && <p className="text-xs text-[#77736D]">{copy.promptHint}</p>}
        </div>

        {totalMatches === 0 ? (
          <div className="bg-white border border-[#D8CBB8] p-10 text-center text-sm text-[#77736D]">
            {copy.noResults}
          </div>
        ) : (
          <div className="space-y-16">
            {matchedProducts.length > 0 && (
              <section className="space-y-6">
                <h2 className="micro-label text-[#B99A67] border-b border-[#17191C]/12 pb-3">
                  {copy.productsHeading} ({matchedProducts.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {matchedProducts.map((p) => (
                    <Link
                      key={p.slug}
                      href={localeHref(locale, `/products/${p.category}/${p.slug}`)}
                      className="group bg-white border border-[#D8CBB8]/80 overflow-hidden block"
                    >
                      <div className="aspect-[16/10] overflow-hidden bg-[#17191C]">
                        <img
                          src={p.heroImage}
                          alt={p.name}
                          className="w-full h-full object-cover arch-image-zoom"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-editorial text-2xl font-light group-hover:text-[#B99A67] transition-colors">
                          {p.name}
                        </h3>
                        <p className="mt-1.5 text-xs text-[#77736D] line-clamp-2">
                          {p.subtitle}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {matchedProjects.length > 0 && (
              <section className="space-y-6">
                <h2 className="micro-label text-[#B99A67] border-b border-[#17191C]/12 pb-3">
                  {copy.projectsHeading} ({matchedProjects.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {matchedProjects.map((proj) => (
                    <Link
                      key={proj.slug}
                      href={localeHref(locale, `/projects/${proj.slug}`)}
                      className="group flex flex-col sm:flex-row bg-white border border-[#D8CBB8]/80 overflow-hidden"
                    >
                      <div className="sm:w-44 shrink-0 bg-[#17191C] aspect-[4/3] sm:aspect-auto overflow-hidden">
                        <img
                          src={proj.coverImage}
                          alt={proj.title}
                          className="w-full h-full object-cover arch-image-zoom"
                        />
                      </div>
                      <div className="p-5 flex flex-col justify-center">
                        <span className="micro-label text-[#B99A67]">
                          {proj.sectorLabel}
                        </span>
                        <h3 className="mt-1 font-editorial text-2xl font-light group-hover:text-[#B99A67] transition-colors">
                          {proj.title}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {matchedArticles.length > 0 && (
              <section className="space-y-6">
                <h2 className="micro-label text-[#B99A67] border-b border-[#17191C]/12 pb-3">
                  {copy.articlesHeading} ({matchedArticles.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {matchedArticles.map((art) => (
                    <Link
                      key={art.slug}
                      href={localeHref(locale, `/inspiration/${art.slug}`)}
                      className="group bg-white border border-[#D8CBB8]/80 p-6 block"
                    >
                      <span className="micro-label text-[#B99A67]">{art.category}</span>
                      <h3 className="mt-2 font-editorial text-2xl font-light group-hover:text-[#B99A67] transition-colors">
                        {art.title}
                      </h3>
                      <p className="mt-2 text-xs text-[#77736D] line-clamp-2">
                        {art.excerpt}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
