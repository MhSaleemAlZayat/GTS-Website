import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { isValidLocale, Locale, localeHref } from "@/lib/i18n";
import { SITE_COPY } from "@/content/uiCopy";
import { CATALOG_DATA } from "@/content/catalogData";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default async function InspirationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const isRtl = locale === "ar";
  const copy = SITE_COPY[locale].inspiration;
  const articles = CATALOG_DATA[locale].articles;
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  const [featured, ...rest] = articles;

  return (
    <div className="bg-[#F2EEE6] text-[#17191C]">
      <section className="pt-36 pb-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="micro-label text-[#B99A67] mb-4">{copy.label}</p>
            <h1 className="font-editorial text-4xl sm:text-6xl font-light leading-[1.08]">
              {copy.heading}
            </h1>
            <p className="mt-5 text-base text-[#77736D] leading-relaxed">
              {copy.subheading}
            </p>
          </div>

          {/* Featured Editorial Story */}
          {featured && (
            <Link
              href={localeHref(locale, `/inspiration/${featured.slug}`)}
              className="group grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#D8CBB8] overflow-hidden mb-12"
            >
              <div className="lg:col-span-7 overflow-hidden bg-[#17191C] aspect-[16/10] lg:aspect-auto">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover arch-image-zoom"
                />
              </div>
              <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-center space-y-5">
                <div className="flex items-center justify-between text-xs text-[#77736D]">
                  <span className="micro-label text-[#B99A67]">{featured.category}</span>
                  <span>{featured.readTime}</span>
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-light group-hover:text-[#B99A67] transition-colors leading-tight">
                  {featured.title}
                </h2>
                <p className="text-sm sm:text-base text-[#77736D] leading-relaxed">
                  {featured.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 pt-2 text-xs uppercase tracking-[0.16em] text-[#17191C] group-hover:text-[#B99A67]">
                  <span>{copy.readArticle}</span>
                  <Arrow className="w-4 h-4" />
                </span>
              </div>
            </Link>
          )}

          {/* Secondary Articles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {rest.map((article) => (
              <Link
                key={article.slug}
                href={localeHref(locale, `/inspiration/${article.slug}`)}
                className="group bg-white border border-[#D8CBB8] overflow-hidden block"
              >
                <div className="overflow-hidden aspect-[16/10] bg-[#17191C]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover arch-image-zoom"
                  />
                </div>
                <div className="p-8 space-y-4">
                  <div className="flex items-center justify-between text-xs text-[#77736D]">
                    <span className="micro-label text-[#B99A67]">{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-editorial text-3xl font-light group-hover:text-[#B99A67] transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#77736D] leading-relaxed">
                    {article.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#17191C] group-hover:text-[#B99A67]">
                    <span>{copy.readArticle}</span>
                    <Arrow className="w-3.5 h-3.5" />
                  </span>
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
