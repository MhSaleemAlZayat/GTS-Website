import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { isValidLocale, Locale, LOCALES, localeHref } from "@/lib/i18n";
import { CATALOG_DATA } from "@/content/catalogData";
import { SITE_COPY } from "@/content/uiCopy";
import { SampleNotice } from "@/components/ui/ArchIcons";
import { BeforeAfterSlider } from "@/components/projects/BeforeAfterSlider";
import { ProjectGalleryClient } from "@/components/projects/ProjectGalleryClient";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    CATALOG_DATA[locale].projects.map((p) => ({
      locale,
      slug: p.slug,
    }))
  );
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const isRtl = locale === "ar";
  const catalog = CATALOG_DATA[locale];
  const copy = SITE_COPY[locale].pages.projectDetail;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  const project = catalog.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const relatedProducts = catalog.products.filter((p) =>
    project.relatedProductSlugs.includes(p.slug)
  );

  return (
    <div className="bg-[#17191C] text-white">
      <div className="pt-32 pb-24 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-5 border-b border-white/10">
          <Link
            href={localeHref(locale, "/projects")}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-white/65 hover:text-[#B99A67]"
          >
            <BackArrow className="w-3.5 h-3.5" />
            <span>{copy.backToProjects}</span>
          </Link>
          {project.isSampleData && <SampleNotice locale={locale} dark />}
        </div>

        {/* Title & Editorial Cover */}
        <div className="max-w-4xl space-y-4 mb-12">
          <p className="micro-label text-[#B99A67]">
            {project.sectorLabel}
            {project.location ? ` · ${project.location}` : ""}
          </p>
          <h1 className="font-editorial text-4xl sm:text-6xl font-light leading-[1.08]">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-white/75 leading-relaxed pt-2">
            {project.summary}
          </p>
        </div>

        <div className="overflow-hidden bg-[#25272A] aspect-[16/9] border border-white/10 mb-20">
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Challenge & Solution Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pb-20 border-b border-white/10">
          <div className="space-y-4">
            <h2 className="micro-label text-[#B99A67]">{copy.challenge}</h2>
            <p className="text-base text-white/80 leading-relaxed">
              {project.challenge}
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="micro-label text-[#B99A67]">{copy.solution}</h2>
            <p className="text-base text-white/80 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Interactive Before & After Comparison */}
        <div className="py-20 border-b border-white/10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="micro-label text-[#B99A67] mb-2">
                {copy.beforeLabel} / {copy.afterLabel}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-light">
                {copy.beforeAfterTitle}
              </h2>
            </div>
          </div>
          <BeforeAfterSlider
            beforeImage={project.beforeImage}
            afterImage={project.afterImage}
            beforeLabel={copy.beforeLabel}
            afterLabel={copy.afterLabel}
            dragInstruction={copy.dragInstruction}
            title={project.title}
          />
        </div>

        {/* Interactive Project Gallery */}
        <div className="py-20 border-b border-white/10 space-y-8">
          <h2 className="font-editorial text-3xl sm:text-4xl font-light">
            {copy.galleryTitle}
          </h2>
          <ProjectGalleryClient
            locale={locale}
            images={project.gallery}
            title={project.title}
          />
        </div>

        {/* Related Products Used */}
        {relatedProducts.length > 0 && (
          <div className="pt-20 space-y-8">
            <h2 className="font-editorial text-3xl sm:text-4xl font-light">
              {copy.relatedProducts}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((prod) => (
                <Link
                  key={prod.slug}
                  href={localeHref(locale, `/products/${prod.category}/${prod.slug}`)}
                  className="group bg-[#25272A] border border-white/10 overflow-hidden block"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={prod.heroImage}
                      alt={prod.name}
                      className="w-full h-full object-cover arch-image-zoom"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-editorial text-2xl font-light text-white group-hover:text-[#B99A67] transition-colors">
                      {prod.name}
                    </h3>
                    <p className="mt-2 text-xs text-white/60 line-clamp-2">
                      {prod.subtitle}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <FinalCtaSection locale={locale} />
    </div>
  );
}
