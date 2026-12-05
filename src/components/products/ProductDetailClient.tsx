"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Locale, localeHref } from "@/lib/i18n";
import { ProductItem, ProjectItem } from "@/content/types";
import { SITE_COPY } from "@/content/uiCopy";
import { ArchButton } from "@/components/ui/ArchButton";
import { SampleNotice } from "@/components/ui/ArchIcons";

interface Props {
  locale: Locale;
  product: ProductItem;
  categoryTitle: string;
  relatedProjects: ProjectItem[];
  relatedProducts: ProductItem[];
}

export function ProductDetailClient({
  locale,
  product,
  categoryTitle,
  relatedProjects,
  relatedProducts,
}: Props) {
  const copy = SITE_COPY[locale].pages.productDetail;
  const isRtl = locale === "ar";
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const [activeImg, setActiveImg] = useState(0);
  const [activeFinish, setActiveFinish] = useState(0);

  return (
    <div className="bg-[#F2EEE6] text-[#17191C] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#17191C]/12 pb-5">
          <Link
            href={localeHref(locale, `/products/${product.category}`)}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#77736D] hover:text-[#17191C] transition-colors"
          >
            <BackArrow className="w-3.5 h-3.5" />
            <span>{categoryTitle}</span>
          </Link>
          {product.isSampleData && <SampleNotice locale={locale} />}
        </div>

        {/* Editorial Two-Column Desktop / Single-Column Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Large Photography & Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative overflow-hidden bg-[#17191C] aspect-[4/3]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={product.gallery[activeImg]}
                  src={product.gallery[activeImg]}
                  alt={product.name}
                  initial={{ opacity: 0.2, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-3 gap-4">
              {product.gallery.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImg(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`relative overflow-hidden aspect-[4/3] border transition-all cursor-pointer ${
                    activeImg === idx
                      ? "border-[#B99A67] ring-1 ring-[#B99A67]"
                      : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Editorial Info, Finishes & Primary CTA */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="micro-label text-[#B99A67] mb-3">{categoryTitle}</p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-light leading-[1.1] text-[#17191C]">
                {product.name}
              </h1>
              <p className="mt-3 text-base text-[#77736D]">{product.subtitle}</p>
              <p className="mt-6 text-sm sm:text-base text-[#17191C]/85 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Materials & Finishes */}
            <div className="pt-6 border-t border-[#17191C]/12 space-y-4">
              <h2 className="micro-label text-[#17191C]">{copy.materialsFinishes}</h2>
              <div className="flex flex-wrap gap-3">
                {product.materialsAndFinishes.map((fin, idx) => (
                  <button
                    key={fin.name}
                    type="button"
                    onClick={() => setActiveFinish(idx)}
                    className={`flex items-center gap-2.5 px-3.5 py-2 border text-xs transition-all cursor-pointer ${
                      activeFinish === idx
                        ? "border-[#17191C] bg-white text-[#17191C]"
                        : "border-[#17191C]/15 bg-transparent text-[#77736D] hover:border-[#B99A67]"
                    }`}
                  >
                    <span
                      className="w-4 h-4 border border-black/15 shrink-0"
                      style={{ backgroundColor: fin.swatchHex }}
                    />
                    <span>{fin.name}</span>
                  </button>
                ))}
              </div>
              {product.materialsAndFinishes[activeFinish] && (
                <p className="text-xs text-[#77736D]">
                  {product.materialsAndFinishes[activeFinish].name} —{" "}
                  {product.materialsAndFinishes[activeFinish].note}
                </p>
              )}
            </div>

            {/* Primary Quote CTA */}
            <div className="pt-2 space-y-3">
              <ArchButton
                href={localeHref(locale, `/request-quote?product=${product.slug}`)}
                variant="obsidian"
                className="w-full"
              >
                {copy.requestQuote}
              </ArchButton>
              <p className="text-[11px] text-[#77736D]">{copy.sampleSpecNote}</p>
            </div>
          </div>
        </div>

        {/* Technical Specifications, Applications & Installation */}
        <div className="mt-20 pt-16 border-t border-[#17191C]/15 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Specs */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-editorial text-3xl font-light text-[#17191C]">
              {copy.specifications}
            </h2>
            <div className="bg-white border border-[#D8CBB8]">
              {product.specifications.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 px-6 py-4 border-b border-[#17191C]/8 last:border-b-0"
                >
                  <span className="sm:col-span-5 text-xs uppercase tracking-[0.12em] text-[#77736D]">
                    {spec.label}
                  </span>
                  <span className="sm:col-span-7 text-sm text-[#17191C] font-medium">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Applications + Installation */}
          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-4">
              <h2 className="font-editorial text-3xl font-light text-[#17191C]">
                {copy.applications}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.applications.map((app) => (
                  <li
                    key={app}
                    className="flex items-start gap-2.5 text-sm text-[#17191C]/85 bg-white/70 border border-[#D8CBB8]/60 px-4 py-3"
                  >
                    <Check className="w-4 h-4 text-[#B99A67] shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="font-editorial text-3xl font-light text-[#17191C]">
                {copy.installation}
              </h2>
              <ul className="space-y-3">
                {product.installationInfo.map((info, i) => (
                  <li key={info} className="flex items-start gap-3 text-sm text-[#77736D] leading-relaxed">
                    <span className="text-xs text-[#B99A67] font-medium pt-0.5">0{i + 1}</span>
                    <span>{info}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <div className="mt-20 pt-16 border-t border-[#17191C]/15">
            <h2 className="font-editorial text-3xl font-light text-[#17191C] mb-8">
              {copy.relatedProjects}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedProjects.map((proj) => (
                <Link
                  key={proj.slug}
                  href={localeHref(locale, `/projects/${proj.slug}`)}
                  className="group block bg-white border border-[#D8CBB8]/70"
                >
                  <div className="overflow-hidden aspect-[16/10] bg-[#17191C]">
                    <img
                      src={proj.coverImage}
                      alt={proj.title}
                      className="w-full h-full object-cover arch-image-zoom"
                    />
                  </div>
                  <div className="p-6">
                    <p className="micro-label text-[#B99A67]">{proj.sectorLabel}</p>
                    <h3 className="mt-2 font-editorial text-2xl font-light group-hover:text-[#B99A67] transition-colors">
                      {proj.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-16 border-t border-[#17191C]/15">
            <h2 className="font-editorial text-3xl font-light text-[#17191C] mb-8">
              {copy.relatedProducts}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={localeHref(locale, `/products/${rel.category}/${rel.slug}`)}
                  className="group flex flex-col sm:flex-row bg-white border border-[#D8CBB8]/70 overflow-hidden"
                >
                  <div className="sm:w-48 shrink-0 overflow-hidden bg-[#17191C] aspect-[4/3] sm:aspect-auto">
                    <img
                      src={rel.heroImage}
                      alt={rel.name}
                      className="w-full h-full object-cover arch-image-zoom"
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-center">
                    <h3 className="font-editorial text-2xl font-light group-hover:text-[#B99A67] transition-colors">
                      {rel.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#77736D] leading-relaxed">
                      {rel.subtitle}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
