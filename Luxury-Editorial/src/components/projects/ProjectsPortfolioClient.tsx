"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowUpLeft } from "lucide-react";
import { Locale, localeHref } from "@/lib/i18n";
import { ProjectItem, ProjectSector } from "@/content/types";
import { SITE_COPY } from "@/content/uiCopy";
import { SampleNotice } from "@/components/ui/ArchIcons";

export function ProjectsPortfolioClient({
  locale,
  projects,
}: {
  locale: Locale;
  projects: ProjectItem[];
}) {
  const copy = SITE_COPY[locale].projects;
  const isRtl = locale === "ar";
  const CornerArrow = isRtl ? ArrowUpLeft : ArrowUpRight;
  const [sector, setSector] = useState<ProjectSector | "all">("all");

  const filters: { id: ProjectSector | "all"; label: string }[] = [
    { id: "all", label: copy.allSectors },
    { id: "residential", label: isRtl ? "سكني فاخر" : "Luxury Residential" },
    { id: "hospitality", label: isRtl ? "ضيافة وفنادق" : "Hospitality" },
    { id: "commercial", label: isRtl ? "تجاري" : "Commercial" },
    { id: "office", label: isRtl ? "مكاتب حديثة" : "Modern Office" },
  ];

  const filtered =
    sector === "all" ? projects : projects.filter((p) => p.sector === sector);

  return (
    <div className="bg-[#17191C] text-white pt-32 pb-28 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl space-y-5 mb-14">
          <div className="flex flex-wrap items-center gap-3">
            <p className="micro-label text-[#B99A67]">{copy.label}</p>
            <SampleNotice locale={locale} dark />
          </div>
          <h1 className="font-editorial text-4xl sm:text-6xl font-light leading-[1.08]">
            {copy.heading}
          </h1>
          <p className="text-base text-white/65 leading-relaxed">
            {copy.subheading}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-3 pb-12 mb-12 border-b border-white/10">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSector(f.id)}
              className={`px-5 py-2.5 text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                sector === f.id
                  ? "bg-[#B99A67] text-[#17191C] border-[#B99A67] font-medium"
                  : "bg-transparent text-white/70 border-white/15 hover:border-[#B99A67] hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Large Photographic Editorial Covers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {filtered.map((project) => (
            <Link
              key={project.slug}
              href={localeHref(locale, `/projects/${project.slug}`)}
              className="group block"
            >
              <div className="relative overflow-hidden bg-[#25272A] aspect-[4/3]">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover arch-image-zoom"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4 border-b border-white/10 pb-6">
                <div className="space-y-2">
                  <p className="micro-label text-[#B99A67]">
                    {project.sectorLabel}
                    {project.location ? ` · ${project.location}` : ""}
                  </p>
                  <h2 className="font-editorial text-3xl font-light text-white group-hover:text-[#B99A67] transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-sm text-white/60 leading-relaxed max-w-lg">
                    {project.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#B99A67] shrink-0 pt-1">
                  <span>{copy.viewProject}</span>
                  <CornerArrow className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
