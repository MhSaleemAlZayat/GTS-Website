import { isValidLocale, Locale } from "@/lib/i18n";
import { SITE_COPY } from "@/content/uiCopy";
import { QuoteForm } from "@/components/forms/QuoteForm";

export default async function RequestQuotePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const page = SITE_COPY[locale].pages.quotePage;

  return (
    <div className="bg-[#F2EEE6] text-[#17191C] pt-36 pb-28 min-h-screen">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-14">
          <p className="micro-label text-[#B99A67] mb-4">{page.eyebrow}</p>
          <h1 className="font-editorial text-4xl sm:text-6xl font-light leading-[1.08]">
            {page.title}
          </h1>
          <p className="mt-5 text-base text-[#77736D] leading-relaxed">
            {page.subtitle}
          </p>
        </div>

        <QuoteForm locale={locale} />
      </div>
    </div>
  );
}
