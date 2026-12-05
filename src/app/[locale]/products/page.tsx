import Link from "next/link";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";
import { isValidLocale, Locale, localeHref } from "@/lib/i18n";
import { SITE_COPY } from "@/content/uiCopy";
import { CATALOG_DATA } from "@/content/catalogData";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const isRtl = locale === "ar";
  const copy = SITE_COPY[locale];
  const catalog = CATALOG_DATA[locale];
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="bg-[#F2EEE6] text-[#17191C]">
      <section className="pt-36 pb-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-16">
            <p className="micro-label text-[#B99A67] mb-4">{copy.solutions.label}</p>
            <h1 className="font-editorial text-4xl sm:text-6xl font-light leading-[1.08]">
              {copy.solutions.heading}
            </h1>
            <p className="mt-5 text-base text-[#77736D] leading-relaxed">
              {copy.solutions.subheading}
            </p>
          </div>

          <div className="space-y-16">
            {catalog.categories.map((cat, idx) => (
              <div
                key={cat.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center bg-white border border-[#D8CBB8]/80 p-6 sm:p-10"
              >
                <div
                  className={`lg:col-span-6 overflow-hidden bg-[#17191C] aspect-[4/3] ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className={`lg:col-span-6 space-y-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <span className="micro-label text-[#B99A67]">0{idx + 1}</span>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-light">
                    {cat.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#77736D] leading-relaxed">
                    {cat.description}
                  </p>
                  <ul className="space-y-2.5 pt-2">
                    {cat.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-[#17191C]/85">
                        <Check className="w-4 h-4 text-[#B99A67] shrink-0 mt-0.5" strokeWidth={1.5} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3">
                    <Link
                      href={localeHref(locale, `/products/${cat.slug}`)}
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#17191C] text-white text-xs uppercase tracking-[0.16em] hover:bg-[#B99A67] hover:text-[#17191C] transition-colors"
                    >
                      <span>{copy.nav.exploreCategory}</span>
                      <DirectionalArrow className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection locale={locale} />
    </div>
  );
}
