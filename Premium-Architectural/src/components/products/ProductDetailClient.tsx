"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Check } from "lucide-react";
import { Locale, localeHref } from "@/lib/i18n";
import { ProductItem, ProjectItem } from "@/content/types";
import { PaButton, SampleTag } from "@/components/ui/Primitives";

export function ProductDetailClient({
  locale,
  product,
  categoryTitle,
  relatedProjects,
  relatedProducts,
}: {
  locale: Locale;
  product: ProductItem;
  categoryTitle: string;
  relatedProjects: ProjectItem[];
  relatedProducts: ProductItem[];
}) {
  const isRtl = locale === "ar";
  const [activeImg, setActiveImg] = useState(0);
  const [activeFinish, setActiveFinish] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string>("specs");

  const accordionItems = [
    {
      id: "specs",
      title: isRtl ? "المواصفات الفنية" : "Technical Specifications",
      content: (
        <div className="divide-y divide-[#E5E1D9]">
          {product.specifications.map((s) => (
            <div key={s.label} className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2 text-sm">
              <span className="sm:col-span-5 text-[#77736D] font-medium">{s.label}</span>
              <span className="sm:col-span-7 text-[#25272A] font-semibold">{s.value}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "materials",
      title: isRtl ? "الخامات والمكونات" : "Materials & Composition",
      content: (
        <ul className="space-y-2.5 text-sm text-[#25272A]">
          {product.materials.map((m) => (
            <li key={m} className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#B99A67] shrink-0 mt-0.5" />
              <span>{m}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "installation",
      title: isRtl ? "معلومات التركيب" : "Installation Information",
      content: (
        <ul className="space-y-2.5 text-sm text-[#77736D]">
          {product.installation.map((step, i) => (
            <li key={step} className="flex items-start gap-3">
              <span className="text-xs font-bold text-[#B99A67] pt-0.5">0{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "maintenance",
      title: isRtl ? "إرشادات الصيانة والعناية" : "Maintenance Instructions",
      content: (
        <ul className="space-y-2.5 text-sm text-[#77736D]">
          {product.maintenance.map((m) => (
            <li key={m} className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#B99A67] shrink-0 mt-0.5" />
              <span>{m}</span>
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <div className="bg-[#F7F5F0] text-[#25272A] py-12 sm:py-16">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-[#E5E1D9]">
          <nav aria-label="Breadcrumb" className="text-xs text-[#77736D] flex items-center gap-2">
            <Link href={localeHref(locale, "/")} className="hover:text-[#25272A]">
              {isRtl ? "الرئيسية" : "Home"}
            </Link>
            <span>/</span>
            <Link href={localeHref(locale, `/products/${product.category}`)} className="hover:text-[#25272A]">
              {categoryTitle}
            </Link>
            <span>/</span>
            <span className="text-[#25272A] font-medium">{product.name}</span>
          </nav>
          {product.isSampleData && <SampleTag locale={locale} />}
        </div>

        {/* 60% Gallery Left / 40% Product Info Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white border border-[#E5E1D9] p-2.5">
              <div className="overflow-hidden aspect-[4/3] bg-[#F7F5F0]">
                <img
                  src={product.gallery[activeImg]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3.5">
              {product.gallery.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setActiveImg(i)}
                  className={`bg-white p-1.5 border transition-colors cursor-pointer ${
                    i === activeImg ? "border-[#B99A67]" : "border-[#E5E1D9] opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full aspect-[4/3] object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E5E1D9] p-7 sm:p-9 space-y-6">
            <div>
              <p className="arch-label text-[#B99A67] mb-2">{categoryTitle}</p>
              <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-[#25272A] leading-tight">
                {product.name}
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#77736D] leading-relaxed">
                {product.overview}
              </p>
            </div>

            {/* Available Finishes */}
            <div className="pt-5 border-t border-[#E5E1D9] space-y-3">
              <h2 className="arch-label text-[#25272A]">
                {isRtl ? "التشطيبات المتاحة" : "Available Finishes"}
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {product.finishes.map((f, i) => (
                  <button
                    key={f.name}
                    type="button"
                    onClick={() => setActiveFinish(i)}
                    className={`flex items-center gap-2 px-3 py-2 border text-xs font-medium cursor-pointer transition-colors ${
                      i === activeFinish
                        ? "border-[#25272A] bg-[#F7F5F0] text-[#25272A]"
                        : "border-[#E5E1D9] text-[#77736D] hover:border-[#B99A67]"
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 border border-black/15"
                      style={{ backgroundColor: f.hex }}
                    />
                    <span>{f.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Applications */}
            <div className="pt-5 border-t border-[#E5E1D9] space-y-3">
              <h2 className="arch-label text-[#25272A]">
                {isRtl ? "التطبيقات" : "Applications"}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#77736D]">
                {product.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#B99A67] shrink-0 mt-0.5" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4">
              <PaButton
                href={localeHref(locale, `/contact?product=${encodeURIComponent(product.name)}#quote`)}
                variant="charcoal"
                className="w-full"
              >
                {isRtl ? "اطلب عرض سعر لهذا المنتج" : "Request a Quote"}
              </PaButton>
            </div>
          </div>
        </div>

        {/* Warm Beige Accordion Specifications Section */}
        <div className="mt-16 bg-[#D8CBB8]/40 border border-[#E5E1D9] p-6 sm:p-10">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#25272A] mb-6">
            {isRtl ? "المواصفات الفنية والتركيب والصيانة" : "Specifications, Installation & Maintenance"}
          </h2>
          <div className="bg-white border border-[#E5E1D9] divide-y divide-[#E5E1D9]">
            {accordionItems.map((item) => {
              const isOpen = openAccordion === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? "" : item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between text-start cursor-pointer hover:bg-[#F7F5F0]/60 transition-colors"
                  >
                    <span className="font-heading text-base font-semibold text-[#25272A]">
                      {item.title}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#B99A67] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && <div className="px-6 pb-6">{item.content}</div>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Related Projects & Related Products */}
        {relatedProjects.length > 0 && (
          <div className="mt-16 space-y-6">
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold">
              {isRtl ? "مشاريع ذات صلة" : "Related Projects"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProjects.map((proj) => (
                <Link
                  key={proj.slug}
                  href={localeHref(locale, `/projects/${proj.slug}`)}
                  className="group bg-white border border-[#E5E1D9] hover:border-[#B99A67] overflow-hidden block"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <img src={proj.image} alt={proj.title} className="w-full h-full object-cover pa-img-hover" />
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-semibold uppercase text-[#B99A67]">{proj.sectorLabel}</span>
                    <h3 className="font-heading text-lg font-semibold mt-1 group-hover:text-[#B99A67]">{proj.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {relatedProducts.length > 0 && (
          <div className="mt-16 space-y-6">
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold">
              {isRtl ? "منتجات ذات صلة" : "Related Products"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={localeHref(locale, `/products/${rel.category}/${rel.slug}`)}
                  className="group bg-white border border-[#E5E1D9] hover:border-[#B99A67] flex flex-col sm:flex-row overflow-hidden"
                >
                  <img src={rel.image} alt={rel.name} className="sm:w-44 aspect-[4/3] sm:aspect-auto object-cover" />
                  <div className="p-5 flex flex-col justify-center">
                    <h3 className="font-heading text-lg font-semibold group-hover:text-[#B99A67]">{rel.name}</h3>
                    <p className="mt-1 text-xs text-[#77736D]">{rel.shortDescription}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
