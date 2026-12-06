import Link from "next/link";
import { notFound } from "next/navigation";
import { isValidLocale, Locale, LOCALES, localeHref } from "@/lib/i18n";
import { PA_CATALOG } from "@/content/catalog";
import { SampleTag } from "@/components/ui/Primitives";
import { BeforeAfterSlider } from "@/components/projects/BeforeAfterSlider";
import { FinalCta } from "@/components/layout/FinalCta";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PA_CATALOG[locale].projects.map((p) => ({ locale, slug: p.slug }))
  );
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const isRtl = locale === "ar";
  const catalog = PA_CATALOG[locale];
  const project = catalog.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const relatedProducts = catalog.products.filter((p) =>
    project.relatedProductSlugs.includes(p.slug)
  );

  return (
    <div className="bg-[#F7F5F0] text-[#25272A]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 space-y-14">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E1D9] pb-5">
          <nav className="text-xs text-[#77736D] flex items-center gap-2">
            <Link href={localeHref(locale, "/projects")} className="hover:text-[#25272A]">
              {isRtl ? "المشاريع" : "Projects"}
            </Link>
            <span>/</span>
            <span className="text-[#25272A] font-medium">{project.title}</span>
          </nav>
          {project.isSampleData && <SampleTag locale={locale} />}
        </div>

        <div className="max-w-3xl space-y-3">
          <p className="arch-label text-[#B99A67]">
            {project.sectorLabel}
            {project.location ? ` · ${project.location}` : ""}
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-semibold">
            {project.title}
          </h1>
          <p className="text-base text-[#77736D] leading-relaxed">{project.summary}</p>
        </div>

        <div className="bg-white border border-[#E5E1D9] p-2.5">
          <img src={project.image} alt={project.title} className="w-full aspect-[16/9] object-cover" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E5E1D9] p-7 space-y-2.5">
            <h2 className="arch-label text-[#B99A67]">
              {isRtl ? "نطاق المشروع" : "Project Scope"}
            </h2>
            <p className="text-sm sm:text-base text-[#77736D] leading-relaxed">{project.scope}</p>
          </div>
          <div className="bg-white border border-[#E5E1D9] p-7 space-y-2.5">
            <h2 className="arch-label text-[#B99A67]">
              {isRtl ? "الحل والتنفيذ" : "Architectural Execution"}
            </h2>
            <p className="text-sm sm:text-base text-[#77736D] leading-relaxed">{project.outcome}</p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold">
            {isRtl ? "مقارنة قبل وبعد التنفيذ" : "Before & After Transformation"}
          </h2>
          <BeforeAfterSlider
            beforeImage={project.beforeImage}
            afterImage={project.afterImage}
            beforeLabel={isRtl ? "قبل" : "Before"}
            afterLabel={isRtl ? "بعد" : "After"}
            title={project.title}
          />
        </div>

        <div className="space-y-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold">
            {isRtl ? "معرض الصور" : "Project Gallery"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {project.gallery.map((img, i) => (
              <div key={`${img}-${i}`} className="bg-white border border-[#E5E1D9] p-2">
                <img src={img} alt={`${project.title} ${i + 1}`} className="w-full aspect-[4/3] object-cover" />
              </div>
            ))}
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="space-y-5 pt-4 border-t border-[#E5E1D9]">
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold">
              {isRtl ? "المنتجات المستخدمة" : "Related Products"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <Link
                  key={p.slug}
                  href={localeHref(locale, `/products/${p.category}/${p.slug}`)}
                  className="bg-white border border-[#E5E1D9] hover:border-[#B99A67] overflow-hidden block"
                >
                  <img src={p.image} alt={p.name} className="w-full aspect-[4/3] object-cover" />
                  <div className="p-5">
                    <h3 className="font-heading text-lg font-semibold">{p.name}</h3>
                    <p className="mt-1 text-xs text-[#77736D]">{p.shortDescription}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
      <FinalCta locale={locale} />
    </div>
  );
}
