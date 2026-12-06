import Link from "next/link";
import { ArrowRight, ArrowLeft, ArrowUpRight, ArrowUpLeft, Download } from "lucide-react";
import { isValidLocale, Locale, localeHref } from "@/lib/i18n";
import { assetPath } from "@/lib/assets";
import { SITE_COPY } from "@/content/uiCopy";
import { CATALOG_DATA } from "@/content/catalogData";
import { ArchButton } from "@/components/ui/ArchButton";
import { ArchIcon, SampleNotice } from "@/components/ui/ArchIcons";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "en";
  const isRtl = locale === "ar";
  const copy = SITE_COPY[locale];
  const catalog = CATALOG_DATA[locale];
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;
  const CornerArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  return (
    <div className="bg-[#F2EEE6] text-[#17191C]">
      {/* SECTION 2 — CINEMATIC HERO */}
      <section className="relative min-h-[94svh] flex items-end bg-[#17191C] text-white overflow-hidden">
        <img
          src={assetPath("/images/hero-interior.jpg")}
          alt={
            isRtl
              ? "تصميم داخلي معماري فاخر بسقف منحوت وإضاءة مدمجة"
              : "Luxury contemporary interior with sculptural architectural ceiling and warm integrated lighting"
          }
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Subtle dark editorial overlay for crisp legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#17191C]/90 via-[#17191C]/45 to-[#17191C]/40" />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-36 pb-16 sm:pb-24">
          <div className="max-w-3xl">
            <p className="micro-label text-[#B99A67] mb-5">{copy.hero.eyebrow}</p>
            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[78px] font-light leading-[1.06] text-white">
              {copy.hero.headline}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-white/80 font-light max-w-2xl leading-relaxed">
              {copy.hero.supporting}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ArchButton href={localeHref(locale, "/products")} variant="gold">
                <span>{copy.hero.primaryCta}</span>
                <DirectionalArrow className="w-4 h-4" strokeWidth={1.5} />
              </ArchButton>
              <ArchButton href={localeHref(locale, "/about")} variant="outline-light">
                {copy.hero.secondaryCta}
              </ArchButton>
            </div>
          </div>

          <div className="hidden sm:flex items-center justify-between mt-16 pt-6 border-t border-white/15 text-xs text-white/55">
            <span className="tracking-[0.16em] uppercase">{copy.hero.scrollCue}</span>
            <span className="tracking-[0.16em] uppercase">
              {isRtl ? "الأسقف · الجدران · الأرضيات · الصوتيات" : "Ceilings · Walls · Flooring · Acoustics"}
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 3 — ABOUT GTS (Editorial Split-Screen) */}
      <section className="bg-[#F2EEE6] py-24 sm:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative overflow-hidden bg-[#25272A] aspect-[4/5]">
                <img
                  src={assetPath("/images/about-architecture.jpg")}
                  alt={
                    isRtl
                      ? "تفاصيل معمارية لالتقاء السقف المنحوت والجدار الحجري"
                      : "Architectural detail of sculpted ceiling and fluted travertine wall"
                  }
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#17191C]/80 to-transparent p-6 sm:p-8">
                  <p className="micro-label text-[#B99A67]">{copy.about.verifiedBlockTitle}</p>
                  <p className="mt-2 text-xs sm:text-sm text-white/85 leading-relaxed max-w-md">
                    {copy.about.verifiedBlockText}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-7">
              <p className="micro-label text-[#B99A67]">{copy.about.label}</p>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-light leading-[1.1] text-[#17191C]">
                {copy.about.heading}
              </h2>
              <p className="text-base sm:text-lg text-[#17191C]/85 leading-relaxed font-normal">
                {copy.about.intro}
              </p>
              <p className="text-sm sm:text-base text-[#77736D] leading-relaxed">
                {copy.about.body}
              </p>

              <div className="pt-4 border-t border-[#17191C]/12 space-y-4">
                {copy.about.verifiedFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 py-2 border-b border-[#17191C]/8"
                  >
                    <span className="micro-label text-[#77736D]">{fact.label}</span>
                    <span className="text-sm text-[#17191C] font-medium">{fact.value}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3">
                <ArchButton href={localeHref(locale, "/about")} variant="obsidian">
                  <span>{copy.about.cta}</span>
                  <DirectionalArrow className="w-4 h-4" strokeWidth={1.5} />
                </ArchButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 4 — OUR SOLUTIONS (4 Large Product Category Cards) */}
      <section className="bg-[#FFFFFF] py-24 sm:py-32 border-t border-[#17191C]/8">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div className="max-w-2xl">
              <p className="micro-label text-[#B99A67] mb-4">{copy.solutions.label}</p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-light text-[#17191C] leading-[1.1]">
                {copy.solutions.heading}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#77736D] leading-relaxed">
                {copy.solutions.subheading}
              </p>
            </div>
            <Link
              href={localeHref(locale, "/products")}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#17191C] border-b border-[#17191C]/35 hover:border-[#B99A67] hover:text-[#B99A67] pb-1.5 transition-colors self-start lg:self-end"
            >
              <span>{copy.solutions.viewAll}</span>
              <DirectionalArrow className="w-3.5 h-3.5" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {catalog.categories.map((cat, idx) => (
              <Reveal key={cat.slug} delay={idx * 0.08}>
                <Link
                  href={localeHref(locale, `/products/${cat.slug}`)}
                  className="group block relative overflow-hidden bg-[#17191C] aspect-[3/4]"
                >
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover arch-image-zoom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17191C]/90 via-[#17191C]/25 to-transparent" />
                  <div className="absolute top-5 inset-x-5 flex items-center justify-between text-xs text-white/70">
                    <span className="tracking-[0.2em]">0{idx + 1}</span>
                    <CornerArrow className="w-4 h-4 text-[#B99A67] opacity-75 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                    <h3 className="font-editorial text-2xl sm:text-[26px] font-light leading-snug group-hover:text-[#B99A67] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-xs text-white/70 leading-relaxed line-clamp-2">
                      {cat.tagline}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#B99A67]">
                      <span>{copy.solutions.exploreLabel}</span>
                      <DirectionalArrow className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — FEATURED PROJECTS (Asymmetrical Editorial Portfolio Grid) */}
      <section className="bg-[#17191C] text-white py-24 sm:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <p className="micro-label text-[#B99A67]">{copy.projects.label}</p>
                <SampleNotice locale={locale} dark />
              </div>
              <h2 className="font-editorial text-4xl sm:text-5xl font-light leading-[1.1]">
                {copy.projects.heading}
              </h2>
              <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                {copy.projects.subheading}
              </p>
            </div>
            <Link
              href={localeHref(locale, "/projects")}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#B99A67] border-b border-[#B99A67]/45 hover:border-white hover:text-white pb-1.5 transition-colors self-start lg:self-end"
            >
              <span>{copy.projects.viewAll}</span>
              <DirectionalArrow className="w-3.5 h-3.5" />
            </Link>
          </Reveal>

          {/* Asymmetrical 12-column editorial grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Project 1 — Large Editorial Feature */}
            {catalog.projects[0] && (
              <Reveal className="lg:col-span-7">
                <Link
                  href={localeHref(locale, `/projects/${catalog.projects[0].slug}`)}
                  className="group block"
                >
                  <div className="relative overflow-hidden bg-[#25272A] aspect-[4/3]">
                    <img
                      src={catalog.projects[0].coverImage}
                      alt={catalog.projects[0].title}
                      className="w-full h-full object-cover arch-image-zoom"
                    />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                    <div>
                      <p className="micro-label text-[#B99A67]">
                        {catalog.projects[0].sectorLabel}
                        {catalog.projects[0].location ? ` · ${catalog.projects[0].location}` : ""}
                      </p>
                      <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-light text-white group-hover:text-[#B99A67] transition-colors">
                        {catalog.projects[0].title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-white/75 group-hover:text-[#B99A67] shrink-0 pt-1">
                      <span>{copy.projects.viewProject}</span>
                      <CornerArrow className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )}

            {/* Project 2 — Offset Vertical Column */}
            {catalog.projects[1] && (
              <Reveal delay={0.1} className="lg:col-span-5 lg:mt-16">
                <Link
                  href={localeHref(locale, `/projects/${catalog.projects[1].slug}`)}
                  className="group block"
                >
                  <div className="relative overflow-hidden bg-[#25272A] aspect-[4/5]">
                    <img
                      src={catalog.projects[1].coverImage}
                      alt={catalog.projects[1].title}
                      className="w-full h-full object-cover arch-image-zoom"
                    />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                    <div>
                      <p className="micro-label text-[#B99A67]">
                        {catalog.projects[1].sectorLabel}
                        {catalog.projects[1].location ? ` · ${catalog.projects[1].location}` : ""}
                      </p>
                      <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-light text-white group-hover:text-[#B99A67] transition-colors">
                        {catalog.projects[1].title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-white/75 group-hover:text-[#B99A67] shrink-0 pt-1">
                      <span>{copy.projects.viewProject}</span>
                      <CornerArrow className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )}

            {/* Project 3 — Offset Left */}
            {catalog.projects[2] && (
              <Reveal delay={0.05} className="lg:col-span-5">
                <Link
                  href={localeHref(locale, `/projects/${catalog.projects[2].slug}`)}
                  className="group block"
                >
                  <div className="relative overflow-hidden bg-[#25272A] aspect-[4/3]">
                    <img
                      src={catalog.projects[2].coverImage}
                      alt={catalog.projects[2].title}
                      className="w-full h-full object-cover arch-image-zoom"
                    />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                    <div>
                      <p className="micro-label text-[#B99A67]">
                        {catalog.projects[2].sectorLabel}
                        {catalog.projects[2].location ? ` · ${catalog.projects[2].location}` : ""}
                      </p>
                      <h3 className="mt-2 font-editorial text-2xl font-light text-white group-hover:text-[#B99A67] transition-colors">
                        {catalog.projects[2].title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-white/75 group-hover:text-[#B99A67] shrink-0 pt-1">
                      <span>{copy.projects.viewProject}</span>
                      <CornerArrow className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )}

            {/* Project 4 — Wide Right */}
            {catalog.projects[3] && (
              <Reveal delay={0.12} className="lg:col-span-7 lg:mt-10">
                <Link
                  href={localeHref(locale, `/projects/${catalog.projects[3].slug}`)}
                  className="group block"
                >
                  <div className="relative overflow-hidden bg-[#25272A] aspect-[16/10]">
                    <img
                      src={catalog.projects[3].coverImage}
                      alt={catalog.projects[3].title}
                      className="w-full h-full object-cover arch-image-zoom"
                    />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                    <div>
                      <p className="micro-label text-[#B99A67]">
                        {catalog.projects[3].sectorLabel}
                        {catalog.projects[3].location ? ` · ${catalog.projects[3].location}` : ""}
                      </p>
                      <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-light text-white group-hover:text-[#B99A67] transition-colors">
                        {catalog.projects[3].title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-white/75 group-hover:text-[#B99A67] shrink-0 pt-1">
                      <span>{copy.projects.viewProject}</span>
                      <CornerArrow className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 6 — WHY CHOOSE GTS? */}
      <section className="bg-[#F2EEE6] py-24 sm:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl mb-16">
            <p className="micro-label text-[#B99A67] mb-4">{copy.whyGts.label}</p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-light text-[#17191C] leading-[1.1]">
              {copy.whyGts.heading}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#17191C]/15">
            {copy.whyGts.items.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 0.08}
                className="py-10 sm:px-6 lg:first:ps-0 lg:last:pe-0 border-b lg:border-b-0 lg:border-e border-[#17191C]/12 last:border-e-0"
              >
                <div className="text-[#B99A67] mb-6">
                  <ArchIcon name={item.icon} className="w-8 h-8" />
                </div>
                <p className="text-xs text-[#77736D] tracking-[0.2em] mb-3">0{idx + 1}</p>
                <h3 className="font-editorial text-2xl font-normal text-[#17191C] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#77736D] leading-relaxed">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 — PRODUCT CATALOGUE */}
      <section className="bg-[#25272A] text-white py-24 sm:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative overflow-hidden bg-[#17191C] border border-white/10 aspect-[4/3]">
                <img
                  src={assetPath("/images/catalogue-mockup.jpg")}
                  alt={
                    isRtl
                      ? "غلاف كتالوج GTS المعماري"
                      : "GTS Architectural Collection hardcover catalogue mockup"
                  }
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
              <p className="micro-label text-[#B99A67]">{copy.catalogue.label}</p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-light leading-[1.1]">
                {copy.catalogue.heading}
              </h2>
              <p className="text-sm sm:text-base text-white/70 leading-relaxed max-w-xl">
                {copy.catalogue.description}
              </p>
              <p className="text-xs text-[#D8CBB8]/80 tracking-[0.1em] uppercase">
                {copy.catalogue.editionNote}
              </p>
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <ArchButton href={localeHref(locale, "/catalogue")} variant="gold">
                  <span>{copy.catalogue.browseCta}</span>
                  <DirectionalArrow className="w-4 h-4" strokeWidth={1.5} />
                </ArchButton>
                <ArchButton href={localeHref(locale, "/catalogue#download")} variant="outline-light">
                  <Download className="w-4 h-4" strokeWidth={1.5} />
                  <span>{copy.catalogue.downloadCta}</span>
                </ArchButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 8 — INSPIRATION AND KNOWLEDGE */}
      <section className="bg-[#FFFFFF] py-24 sm:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div className="max-w-2xl">
              <p className="micro-label text-[#B99A67] mb-4">{copy.inspiration.label}</p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-light text-[#17191C] leading-[1.1]">
                {copy.inspiration.heading}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#77736D] leading-relaxed">
                {copy.inspiration.subheading}
              </p>
            </div>
            <Link
              href={localeHref(locale, "/inspiration")}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#17191C] border-b border-[#17191C]/35 hover:border-[#B99A67] hover:text-[#B99A67] pb-1.5 transition-colors self-start lg:self-end"
            >
              <span>{copy.inspiration.viewAll}</span>
              <DirectionalArrow className="w-3.5 h-3.5" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {catalog.articles.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.08}>
                <Link
                  href={localeHref(locale, `/inspiration/${article.slug}`)}
                  className="group block"
                >
                  <div className="overflow-hidden bg-[#25272A] aspect-[4/3]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover arch-image-zoom"
                    />
                  </div>
                  <div className="mt-5 space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#77736D]">
                      <span className="micro-label text-[#B99A67]">{article.category}</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-editorial text-2xl font-normal text-[#17191C] group-hover:text-[#B99A67] transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-sm text-[#77736D] leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1.5 pt-1 text-xs uppercase tracking-[0.14em] text-[#17191C] group-hover:text-[#B99A67]">
                      <span>{copy.inspiration.readArticle}</span>
                      <DirectionalArrow className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — TESTIMONIALS (Placeholder Structure Only — Zero Fabricated Reviews) */}
      <section className="bg-[#F2EEE6] py-24 sm:py-32 border-t border-[#17191C]/8">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="micro-label text-[#B99A67] mb-4">{copy.testimonials.label}</p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-light text-[#17191C] leading-[1.1]">
                {copy.testimonials.heading}
              </h2>
            </div>
            <p className="text-xs text-[#77736D] border border-[#77736D]/25 bg-[#D8CBB8]/25 px-4 py-2.5 max-w-md">
              {copy.testimonials.placeholderNotice}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {copy.testimonials.slots.map((slot, idx) => (
              <Reveal
                key={slot.slotTitle}
                delay={idx * 0.08}
                className="bg-[#FFFFFF] border border-[#D8CBB8] p-8 flex flex-col justify-between min-h-[260px]"
              >
                <div>
                  <span className="micro-label text-[#B99A67] block mb-5">
                    {slot.slotTitle}
                  </span>
                  <p className="font-editorial text-xl sm:text-[22px] text-[#17191C]/80 leading-relaxed italic">
                    “{slot.placeholderQuote}”
                  </p>
                </div>
                <div className="mt-8 pt-5 border-t border-[#17191C]/10">
                  <p className="text-sm font-medium text-[#17191C]">
                    {slot.clientRolePlaceholder}
                  </p>
                  <p className="text-xs text-[#77736D] mt-1">{slot.sectorPlaceholder}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — FINAL CTA */}
      <FinalCtaSection locale={locale} />
    </div>
  );
}
