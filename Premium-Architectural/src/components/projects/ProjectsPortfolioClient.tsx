"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Locale, localeHref } from "@/lib/i18n";
import { ProjectItem, ProjectSector } from "@/content/types";
import { SampleTag } from "@/components/ui/Primitives";

export function ProjectsPortfolioClient({
  locale,
  projects,
}: {
  locale: Locale;
  projects: ProjectItem[];
}) {
  const isRtl = locale === "ar";
  const Arrow = isRtl ? ArrowLeft : ArrowRight;
  const [sector, setSector] = useState<ProjectSector | "all">("all");

  const featured = projects.find((p) => p.featured) || projects[0];
  const filtered =
    sector === "all" ? projects : projects.filter((p) => p.sector === sector);

  const filters: { id: ProjectSector | "all"; label: string }[] = [
    { id: "all", label: isRtl ? "جميع المشاريع" : "All Projects" },
    { id: "residential", label: isRtl ? "سكني" : "Residential" },
    { id: "commercial", label: isRtl ? "تجاري" : "Commercial" },
    { id: "hospitality", label: isRtl ? "ضيافة" : "Hospitality" },
    { id: "office", label: isRtl ? "مكاتب" : "Office" },
  ];

  return (
    <div className="bg-[#F7F5F0] text-[#25272A]">
      {/* Featured Project Hero */}
      <section className="bg-white border-b border-[#E5E1D9] py-14 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <p className="arch-label text-[#B99A67]">
              {isRtl ? "سجل المشاريع المعمارية" : "PROJECTS PORTFOLIO"}
            </p>
            <SampleTag locale={locale} />
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-semibold mb-10">
            {isRtl ? "مشاريع معمارية مختارة" : "Architectural Portfolio"}
          </h1>

          {featured && (
            <Link
              href={localeHref(locale, `/projects/${featured.slug}`)}
              className="group grid grid-cols-1 lg:grid-cols-12 bg-[#F7F5F0] border border-[#E5E1D9] hover:border-[#B99A67] transition-colors overflow-hidden"
            >
              <div className="lg:col-span-7 overflow-hidden aspect-[16/10] lg:aspect-auto">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover pa-img-hover"
                />
              </div>
              <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-center space-y-4">
                <span className="arch-label text-[#B99A67]">
                  {isRtl ? "مشروع مميز" : "Featured Project"} · {featured.sectorLabel}
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-semibold group-hover:text-[#B99A67] transition-colors">
                  {featured.title}
                </h2>
                <p className="text-sm text-[#77736D] leading-relaxed">
                  {featured.summary}
                </p>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#25272A] pt-2">
                  <span>{isRtl ? "عرض دراسة الحالة" : "View Case Study"}</span>
                  <Arrow className="w-4 h-4" />
                </span>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap gap-2.5 mb-10">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setSector(f.id)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                  sector === f.id
                    ? "bg-[#25272A] text-white border-[#25272A]"
                    : "bg-white text-[#25272A] border-[#E5E1D9] hover:border-[#B99A67]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((proj) => (
              <Link
                key={proj.slug}
                href={localeHref(locale, `/projects/${proj.slug}`)}
                className="group bg-white border border-[#E5E1D9] hover:border-[#B99A67] transition-colors overflow-hidden block"
              >
                <div className="overflow-hidden aspect-[16/10]">
                  <img src={proj.image} alt={proj.title} className="w-full h-full object-cover pa-img-hover" />
                </div>
                <div className="p-6 space-y-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B99A67]">
                    {proj.sectorLabel}
                    {proj.location ? ` · ${proj.location}` : ""}
                  </p>
                  <h3 className="font-heading text-2xl font-semibold group-hover:text-[#B99A67] transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-sm text-[#77736D] leading-relaxed">{proj.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
