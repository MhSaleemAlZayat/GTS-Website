import Link from "next/link";
import { notFound } from "next/navigation";
import { isValidLocale, Locale, LOCALES, localeHref } from "@/lib/i18n";
import { PA_CATALOG } from "@/content/catalog";
import { FinalCta } from "@/components/layout/FinalCta";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PA_CATALOG[locale].articles.map((a) => ({ locale, slug: a.slug }))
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
  const catalog = PA_CATALOG[locale];
  const article = catalog.articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const relatedProducts = catalog.products.filter((p) =>
    article.relatedProductSlugs.includes(p.slug)
  );
  const relatedProjects = catalog.projects.filter((p) =>
    article.relatedProjectSlugs.includes(p.slug)
  );

  return (
    <div className="bg-[#F7F5F0] text-[#25272A]">
      <article className="max-w-[960px] mx-auto px-5 sm:px-8 py-14 sm:py-16 space-y-10">
        <nav className="text-xs text-[#77736D] flex items-center gap-2">
          <Link href={localeHref(locale, "/inspiration")} className="hover:text-[#25272A]">
            {isRtl ? "الإلهام والمعرفة" : "Inspiration"}
          </Link>
          <span>/</span>
          <span className="text-[#25272A] font-medium">{article.title}</span>
        </nav>

        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs text-[#77736D]">
            <span className="font-semibold text-[#B99A67] uppercase">{article.category}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-semibold leading-tight">
            {article.title}
          </h1>
          <p className="text-base text-[#77736D] leading-relaxed">{article.excerpt}</p>
        </div>

        <div className="bg-white border border-[#E5E1D9] p-2.5">
          <img src={article.image} alt={article.title} className="w-full aspect-[16/9] object-cover" />
        </div>

        <div className="bg-white border border-[#E5E1D9] p-7 sm:p-10 space-y-8">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="font-heading text-2xl font-semibold text-[#25272A]">
                {sec.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#77736D] leading-relaxed">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        {/* Related Products & Projects */}
        {(relatedProducts.length > 0 || relatedProjects.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {relatedProducts.map((p) => (
              <Link
                key={p.slug}
                href={localeHref(locale, `/products/${p.category}/${p.slug}`)}
                className="bg-white border border-[#E5E1D9] hover:border-[#B99A67] p-5 block"
              >
                <span className="text-[11px] font-semibold uppercase text-[#B99A67]">
                  {isRtl ? "منتج ذو صلة" : "Related Product"}
                </span>
                <h3 className="font-heading text-lg font-semibold mt-1">{p.name}</h3>
              </Link>
            ))}
            {relatedProjects.map((pr) => (
              <Link
                key={pr.slug}
                href={localeHref(locale, `/projects/${pr.slug}`)}
                className="bg-white border border-[#E5E1D9] hover:border-[#B99A67] p-5 block"
              >
                <span className="text-[11px] font-semibold uppercase text-[#B99A67]">
                  {isRtl ? "مشروع ذو صلة" : "Related Project"}
                </span>
                <h3 className="font-heading text-lg font-semibold mt-1">{pr.title}</h3>
              </Link>
            ))}
          </div>
        )}
      </article>
      <FinalCta locale={locale} />
    </div>
  );
}
