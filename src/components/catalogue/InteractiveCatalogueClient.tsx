"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Download, Check } from "lucide-react";
import { Locale, localeHref } from "@/lib/i18n";
import { assetPath } from "@/lib/assets";
import { CatalogueSpread } from "@/content/types";
import { SITE_COPY } from "@/content/uiCopy";
import { ArchButton } from "@/components/ui/ArchButton";

export function InteractiveCatalogueClient({
  locale,
  spreads,
}: {
  locale: Locale;
  spreads: CatalogueSpread[];
}) {
  const copy = SITE_COPY[locale].pages.cataloguePage;
  const homeCat = SITE_COPY[locale].catalogue;
  const isRtl = locale === "ar";
  const [index, setIndex] = useState(0);
  const [downloaded, setDownloaded] = useState(false);

  const current = spreads[index];
  const prev = () => setIndex((i) => (i === 0 ? spreads.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === spreads.length - 1 ? 0 : i + 1));

  const handleDownloadSummary = () => {
    const summaryText = [
      "GTS — GLOBAL TRADING SERVICES",
      "Architectural Collection Specification Index",
      "Website: https://gts-eg.com/",
      "Address: 1 Qura Ben Churiq Street, Giza Square, Egypt",
      "Phone: +2 010 133 63 881 | Email: info@gts-eg.com",
      "",
      ...spreads.map(
        (s) =>
          `[${s.pageRange}] ${s.title} — ${s.subtitle}\n${s.description}\n- ${s.highlights.join("\n- ")}\n`
      ),
    ].join("\n");

    const blob = new Blob([summaryText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "GTS-Architectural-Collection-Index.txt";
    a.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  return (
    <div className="bg-[#17191C] text-white pt-32 pb-28 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-20 border-b border-white/10">
          <div className="lg:col-span-6 space-y-6">
            <p className="micro-label text-[#B99A67]">{copy.eyebrow}</p>
            <h1 className="font-editorial text-4xl sm:text-6xl font-light leading-[1.08]">
              {copy.title}
            </h1>
            <p className="text-base text-white/70 leading-relaxed max-w-xl">
              {copy.subtitle}
            </p>
            <div id="download" className="pt-3 flex flex-wrap items-center gap-4">
              <ArchButton onClick={handleDownloadSummary} variant="gold">
                <Download className="w-4 h-4" strokeWidth={1.5} />
                <span>{homeCat.downloadCta}</span>
              </ArchButton>
              <ArchButton href={localeHref(locale, "/request-quote")} variant="outline-light">
                {copy.requestPrinted}
              </ArchButton>
            </div>
            <p className="text-xs text-white/45">
              {downloaded
                ? isRtl
                  ? "تم تحميل ملخص فهرس المواصفات بنجاح."
                  : "Specification index downloaded successfully."
                : copy.downloadNotice}
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-white/10 bg-[#25272A] aspect-[4/3]">
              <img
                src={assetPath("/images/catalogue-mockup.jpg")}
                alt={copy.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Interactive Spread Previewer */}
        <div className="pt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <p className="micro-label text-[#B99A67] mb-2">{copy.previewTitle}</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-light">
                {current.title}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label={copy.previousSpread}
                className="p-3 border border-white/20 text-white hover:border-[#B99A67] hover:text-[#B99A67] transition-colors cursor-pointer"
              >
                {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
              </button>
              <span className="text-xs tracking-[0.2em] text-white/70 px-3">
                0{index + 1} / 0{spreads.length}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label={copy.nextSpread}
                className="p-3 border border-white/20 text-white hover:border-[#B99A67] hover:text-[#B99A67] transition-colors cursor-pointer"
              >
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Book Spread Frame */}
          <div className="bg-[#25272A] border border-white/12 p-6 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Left Page: Photography */}
                <div className="lg:col-span-6 overflow-hidden bg-[#17191C] aspect-[4/3] border border-white/10">
                  <img
                    src={current.image}
                    alt={current.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Right Page: Editorial Spec Sheet */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="micro-label text-[#B99A67]">GTS MONOGRAPH</span>
                    <span className="text-xs text-white/50 tracking-[0.18em]">
                      {current.pageRange}
                    </span>
                  </div>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-light text-white">
                    {current.title}
                  </h3>
                  <p className="text-sm text-[#D8CBB8]">{current.subtitle}</p>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {current.description}
                  </p>
                  <ul className="space-y-3 pt-2">
                    {current.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-sm text-white/80">
                        <Check className="w-4 h-4 text-[#B99A67] shrink-0 mt-0.5" strokeWidth={1.5} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Spread Index Tabs */}
            <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-3">
              {spreads.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`text-start p-3 border transition-colors cursor-pointer ${
                    i === index
                      ? "border-[#B99A67] bg-[#17191C] text-white"
                      : "border-white/10 text-white/55 hover:border-white/30 hover:text-white"
                  }`}
                >
                  <span className="block text-[10px] tracking-[0.18em] text-[#B99A67]">
                    {s.pageRange}
                  </span>
                  <span className="mt-1 block text-xs font-medium truncate">
                    {s.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
