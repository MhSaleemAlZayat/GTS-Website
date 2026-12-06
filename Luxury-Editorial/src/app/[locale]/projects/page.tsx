import { isValidLocale, Locale } from "@/lib/i18n";
import { CATALOG_DATA } from "@/content/catalogData";
import { ProjectsPortfolioClient } from "@/components/projects/ProjectsPortfolioClient";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const projects = CATALOG_DATA[locale].projects;

  return (
    <>
      <ProjectsPortfolioClient locale={locale} projects={projects} />
      <FinalCtaSection locale={locale} />
    </>
  );
}
