import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { isValidLocale, Locale, LOCALES, localeHref } from "@/lib/i18n";
import { CATALOG_DATA } from "@/content/catalogData";
import { SITE_COPY } from "@/content/uiCopy";
import { ArchButton } from "@/components/ui/ArchButton";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    CATALOG_DATA[locale].articles.map((a) => ({
      locale,
      slug: a.slug,
    }))
  );
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const isRtl = locale === "ar";
  const catalog = CATALOG_DATA[locale];
  const copy = SITE_COPY[locale];
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  const article = catalog.articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const relatedCat = catalog.categories.find(
    (c) => c.slug === article.relatedCategory
  );

  return (
    <div className="bg-[#F2EEE6] text-[#17191C]">
      <article className="pt-32 pb-24 max-w-[1000px] mx-auto px-5 sm:px-8">
        <Link
          href={localeHref(locale, "/inspiration")}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#77736D] hover:text-[#17191C] mb-10"
        >
          <BackArrow className="w-3.5 h-3.5" />
          <span>{copy.nav.inspiration}</span>
        </Link>

        <div className="space-y-5 mb-10">
          <div className="flex items-center gap-4 text-xs text-[#77736D]">
            <span className="micro-label text-[#B99A67]">{article.category}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-6xl font-light leading-[1.08]">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-[#77736D] leading-relaxed">
            {article.excerpt}
          </p>
        </div>

        <div className="overflow-hidden bg-[#17191C] aspect-[16/9] mb-14">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Pull Quote */}
        <blockquote className="my-12 ps-6 border-s-2 border-[#B99A67] font-editorial text-2xl sm:text-3xl font-light text-[#17191C] italic leading-relaxed">
          “{article.pullQuote}”
        </blockquote>

        {/* Editorial Sections */}
        <div className="space-y-10">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-[#17191C]">
                {sec.heading}
              </h2>
              <p className="text-base text-[#17191C]/80 leading-relaxed">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        {/* Related Solution CTA */}
        {relatedCat && (
          <div className="mt-16 p-8 bg-white border border-[#D8CBB8] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="micro-label text-[#B99A67] mb-2">
                {isRtl ? "الحل المعماري المرتبط" : "Related Architectural System"}
              </p>
              <h3 className="font-editorial text-2xl font-light">{relatedCat.title}</h3>
              <p className="text-xs text-[#77736D] mt-1">{relatedCat.tagline}</p>
            </div>
            <ArchButton
              href={localeHref(locale, `/products/${relatedCat.slug}`)}
              variant="obsidian"
            >
              {copy.solutions.exploreLabel}
            </ArchButton>
          </div>
        )}
      </article>

      <FinalCtaSection locale={locale} />
    </div>
  );
}
