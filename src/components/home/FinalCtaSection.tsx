import { Locale, localeHref } from "@/lib/i18n";
import { assetPath } from "@/lib/assets";
import { SITE_COPY } from "@/content/uiCopy";
import { ArchButton } from "@/components/ui/ArchButton";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCtaSection({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale].finalCta;

  return (
    <section className="relative overflow-hidden bg-[#17191C] text-white py-28 sm:py-36">
      <img
        src={assetPath("/images/hero-interior.jpg")}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-20 scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#17191C]/85 via-[#17191C]/75 to-[#17191C]" />

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 text-center">
        <Reveal>
          <p className="micro-label text-[#B99A67] mb-5">{copy.eyebrow}</p>
          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight max-w-3xl mx-auto leading-[1.12]">
            {copy.headline}
          </h2>
          <p className="mt-6 text-base sm:text-lg text-white/70 max-w-xl mx-auto font-light">
            {copy.supporting}
          </p>
          <div className="mt-10 flex justify-center">
            <ArchButton href={localeHref(locale, "/request-quote")} variant="gold">
              {copy.cta}
            </ArchButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
