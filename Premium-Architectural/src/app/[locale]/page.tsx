import Link from "next/link";
import { ArrowRight, ArrowLeft, Download, BookOpen } from "lucide-react";
import { isValidLocale, Locale, localeHref } from "@/lib/i18n";
import { assetPath } from "@/lib/assets";
import { PA_COPY } from "@/content/siteCopy";
import { PA_CATALOG } from "@/content/catalog";
import { PaButton, PillarIcon, SampleTag } from "@/components/ui/Primitives";
import { FinalCta } from "@/components/layout/FinalCta";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const isRtl = locale === "ar";
  const copy = PA_COPY[locale];
  const catalog = PA_CATALOG[locale];
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="bg-[#F7F5F0] text-[#25272A]">
      {/* SECTION 2 — BRIGHT SPLIT ARCHITECTURAL HERO */}
      <section className="bg-[#F7F5F0] border-b border-[#E5E1D9]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-8 h-[2px] bg-[#B99A67]" />
                <p className="arch-label text-[#77736D]">{copy.hero.eyebrow}</p>
              </div>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[52px] font-semibold text-[#25272A] leading-[1.12]">
                {copy.hero.headline}
              </h1>
              <p className="text-base sm:text-lg text-[#77736D] leading-relaxed">
                {copy.hero.supporting}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <PaButton href={localeHref(locale, "/products")} variant="charcoal">
                  <span>{copy.hero.primaryCta}</span>
                  <Arrow className="w-4 h-4" />
                </PaButton>
                <PaButton href={localeHref(locale, "/about")} variant="outline-dark">
                  {copy.hero.secondaryCta}
                </PaButton>
              </div>
              <p className="pt-4 border-t border-[#E5E1D9] text-xs font-medium tracking-[0.1em] uppercase text-[#77736D]">
                {copy.hero.trustLine}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="relative bg-white p-2.5 border border-[#E5E1D9] shadow-sm">
                <div className="overflow-hidden aspect-[16/10] bg-[#D8CBB8]/30">
                  <img
                    src={assetPath("/images/project-residential.jpg")}
                    alt={
                      isRtl
                        ? "مساحة معمارية حديثة مشرقة بسقف جبسي وإضاءة مدمجة"
                        : "Bright modern architectural interior with sculpted ceiling and integrated lighting"
                    }
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — ABOUT GTS (Balanced Two-Column on White) */}
      <section className="bg-white py-20 sm:py-28 border-b border-[#E5E1D9]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-[#E5E1D9] aspect-[4/3] bg-[#F7F5F0]">
              <img
                src={assetPath("/images/inspiration-editorial.jpg")}
                alt={copy.about.heading}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-6">
            <p className="arch-label text-[#B99A67]">{copy.about.label}</p>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#25272A] leading-tight">
              {copy.about.heading}
            </h2>
            <p className="text-base text-[#25272A]/85 leading-relaxed">
              {copy.about.intro}
            </p>
            <p className="text-sm sm:text-base text-[#77736D] leading-relaxed">
              {copy.about.body}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E5E1D9]">
              {copy.about.verifiedFacts.map((fact) => (
                <div key={fact.label} className="bg-[#F7F5F0] border border-[#E5E1D9] p-4">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B99A67]">
                    {fact.label}
                  </span>
                  <span className="mt-1.5 block text-xs font-medium text-[#25272A] leading-snug">
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <PaButton href={localeHref(locale, "/about")} variant="outline-dark">
                <span>{copy.about.cta}</span>
                <Arrow className="w-4 h-4" />
              </PaButton>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — OUR SOLUTIONS (4 Clean Architectural Product Cards) */}
      <section className="bg-[#F7F5F0] py-20 sm:py-28 border-b border-[#E5E1D9]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="arch-label text-[#B99A67]">{copy.solutions.label}</p>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#25272A]">
                {copy.solutions.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#77736D]">
                {copy.solutions.subheading}
              </p>
            </div>
            <Link
              href={localeHref(locale, "/products")}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#25272A] hover:text-[#B99A67]"
            >
              <span>{copy.solutions.viewAll}</span>
              <Arrow className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {catalog.categories.map((cat) => (
              <Link
                key={cat.slug}
                href={localeHref(locale, `/products/${cat.slug}`)}
                className="group bg-white border border-[#E5E1D9] hover:border-[#B99A67] transition-all flex flex-col shadow-xs"
              >
                <div className="overflow-hidden aspect-[4/3] bg-[#F7F5F0]">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover pa-img-hover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-heading text-xl font-semibold text-[#25272A] group-hover:text-[#B99A67] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#77736D] leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#25272A] group-hover:text-[#B99A67]">
                    <span>{copy.solutions.explore}</span>
                    <Arrow className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — FEATURED PROJECTS (Bright Asymmetrical Architectural Grid) */}
      <section className="bg-white py-20 sm:py-28 border-b border-[#E5E1D9]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <p className="arch-label text-[#B99A67]">{copy.projects.label}</p>
                <SampleTag locale={locale} />
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#25272A]">
                {copy.projects.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#77736D]">
                {copy.projects.subheading}
              </p>
            </div>
            <Link
              href={localeHref(locale, "/projects")}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#25272A] hover:text-[#B99A67]"
            >
              <span>{copy.projects.viewAll}</span>
              <Arrow className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            {catalog.projects.map((proj, i) => (
              <Link
                key={proj.slug}
                href={localeHref(locale, `/projects/${proj.slug}`)}
                className={`group bg-[#F7F5F0] border border-[#E5E1D9] hover:border-[#B99A67] transition-colors overflow-hidden block ${
                  i === 0 || i === 3 ? "lg:col-span-7" : "lg:col-span-5"
                }`}
              >
                <div className="overflow-hidden aspect-[16/10] bg-[#D8CBB8]/30">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover pa-img-hover"
                  />
                </div>
                <div className="p-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B99A67]">
                      {proj.sectorLabel}
                      {proj.location ? ` · ${proj.location}` : ""}
                    </p>
                    <h3 className="mt-1.5 font-heading text-xl font-semibold text-[#25272A] group-hover:text-[#B99A67] transition-colors">
                      {proj.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#25272A] shrink-0 pt-1">
                    <span>{copy.projects.viewProject}</span>
                    <Arrow className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — WHY CHOOSE GTS? (White Cards, Charcoal Text, Gold Icons) */}
      <section className="bg-[#F7F5F0] py-20 sm:py-28 border-b border-[#E5E1D9]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="arch-label text-[#B99A67]">{copy.whyGts.label}</p>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#25272A]">
              {copy.whyGts.heading}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {copy.whyGts.items.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-[#E5E1D9] p-7 space-y-4"
              >
                <div className="w-11 h-11 bg-[#F7F5F0] border border-[#E5E1D9] flex items-center justify-center text-[#B99A67]">
                  <PillarIcon name={item.icon} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-[#25272A]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#77736D] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 — PRODUCT CATALOGUE (Warm Beige #D8CBB8 Bright Section) */}
      <section className="bg-[#D8CBB8] py-20 sm:py-24 border-b border-[#E5E1D9]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="bg-[#F7F5F0] border border-[#E5E1D9] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              {/* Architectural Light Catalogue Cover Mockup */}
              <div className="bg-white border border-[#E5E1D9] p-6 sm:p-8 shadow-md aspect-[4/3] flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-[#E5E1D9] pb-4">
                  <span className="text-xs font-bold tracking-[0.22em] text-[#25272A] border border-[#25272A] px-2 py-0.5">
                    GTS
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B99A67]">
                    {copy.catalogue.editionTag}
                  </span>
                </div>
                <div className="overflow-hidden aspect-[16/9] my-4">
                  <img
                    src={assetPath("/images/solution-ceilings.jpg")}
                    alt={copy.catalogue.heading}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#77736D]">
                  <span className="font-semibold text-[#25272A]">GTS Architectural Systems</span>
                  <span>gts-eg.com</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="arch-label text-[#B99A67]">{copy.catalogue.label}</p>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#25272A]">
                {copy.catalogue.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#77736D] leading-relaxed max-w-xl">
                {copy.catalogue.description}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <PaButton href={localeHref(locale, "/catalogue")} variant="charcoal">
                  <BookOpen className="w-4 h-4" />
                  <span>{copy.catalogue.browseCta}</span>
                </PaButton>
                <PaButton href={localeHref(locale, "/catalogue#download")} variant="outline-dark">
                  <Download className="w-4 h-4" />
                  <span>{copy.catalogue.downloadCta}</span>
                </PaButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — DESIGN INSPIRATION */}
      <section className="bg-white py-20 sm:py-28 border-b border-[#E5E1D9]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="arch-label text-[#B99A67]">{copy.inspiration.label}</p>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#25272A]">
                {copy.inspiration.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#77736D]">
                {copy.inspiration.subheading}
              </p>
            </div>
            <Link
              href={localeHref(locale, "/inspiration")}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#25272A] hover:text-[#B99A67]"
            >
              <span>{copy.inspiration.viewAll}</span>
              <Arrow className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {catalog.articles.map((art) => (
              <Link
                key={art.slug}
                href={localeHref(locale, `/inspiration/${art.slug}`)}
                className="group bg-[#F7F5F0] border border-[#E5E1D9] hover:border-[#B99A67] transition-colors flex flex-col"
              >
                <div className="overflow-hidden aspect-[16/10]">
                  <img
                    src={art.image}
                    alt={art.title}
                    className="w-full h-full object-cover pa-img-hover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-[#77736D]">
                      <span className="font-semibold text-[#B99A67]">{art.category}</span>
                      <span>{art.readTime}</span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-[#25272A] group-hover:text-[#B99A67] transition-colors">
                      {art.title}
                    </h3>
                    <p className="text-sm text-[#77736D] leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#25272A]">
                    <span>{copy.inspiration.readMore}</span>
                    <Arrow className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — TESTIMONIALS (Clean White, Placeholder-Only) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="arch-label text-[#B99A67]">{copy.testimonials.label}</p>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#25272A]">
                {copy.testimonials.heading}
              </h2>
            </div>
            <p className="text-xs text-[#77736D] bg-[#F7F5F0] border border-[#E5E1D9] px-4 py-2">
              {copy.testimonials.notice}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {copy.testimonials.slots.map((slot) => (
              <div
                key={slot.tag}
                className="bg-[#F7F5F0] border border-[#E5E1D9] p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B99A67]">
                    {slot.tag}
                  </span>
                  <p className="mt-4 text-sm sm:text-base text-[#25272A]/85 leading-relaxed">
                    “{slot.quote}”
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E5E1D9]">
                  <p className="text-sm font-semibold text-[#25272A]">{slot.author}</p>
                  <p className="text-xs text-[#77736D] mt-0.5">{slot.sector}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — FINAL CTA (Controlled Contrast Charcoal) */}
      <FinalCta locale={locale} />
    </div>
  );
}
