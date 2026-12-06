import { Locale, localeHref } from "@/lib/i18n";
import { PA_COPY } from "@/content/siteCopy";
import { PaButton } from "@/components/ui/Primitives";

export function FinalCta({ locale }: { locale: Locale }) {
  const copy = PA_COPY[locale].finalCta;

  return (
    <section className="bg-[#25272A] text-white py-20 sm:py-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 border-s-2 border-[#B99A67] ps-6 sm:ps-8">
          <div className="max-w-2xl space-y-3">
            <p className="arch-label text-[#B99A67]">{copy.eyebrow}</p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-tight">
              {copy.headline}
            </h2>
            <p className="text-sm sm:text-base text-white/75">{copy.supporting}</p>
          </div>
          <div className="shrink-0">
            <PaButton href={localeHref(locale, "/contact#quote")} variant="gold">
              {copy.cta}
            </PaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
