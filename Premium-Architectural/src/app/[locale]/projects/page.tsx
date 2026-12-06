import { isValidLocale, Locale } from "@/lib/i18n";
import { PA_CATALOG } from "@/content/catalog";
import { ProjectsPortfolioClient } from "@/components/projects/ProjectsPortfolioClient";
import { FinalCta } from "@/components/layout/FinalCta";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";

  return (
    <>
      <ProjectsPortfolioClient locale={locale} projects={PA_CATALOG[locale].projects} />
      <FinalCta locale={locale} />
    </>
  );
}
