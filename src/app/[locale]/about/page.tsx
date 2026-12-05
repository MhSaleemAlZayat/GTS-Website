import { isValidLocale, Locale, localeHref } from "@/lib/i18n";
import { assetPath } from "@/lib/assets";
import { SITE_COPY } from "@/content/uiCopy";
import { ArchIcon } from "@/components/ui/ArchIcons";
import { ArchButton } from "@/components/ui/ArchButton";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const copy = SITE_COPY[locale];
  const page = copy.pages.aboutPage;

  return (
    <div className="bg-[#F2EEE6] text-[#17191C]">
      {/* Dark Architectural Hero */}
      <section className="relative bg-[#17191C] text-white pt-40 pb-24 overflow-hidden">
        <img
          src={assetPath("/images/about-architecture.jpg")}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#17191C] via-[#17191C]/70 to-[#17191C]/60" />
        <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="micro-label text-[#B99A67] mb-5">{page.eyebrow}</p>
          <h1 className="font-editorial text-4xl sm:text-6xl font-light max-w-4xl leading-[1.08]">
            {page.title}
          </h1>
          <p className="mt-6 text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed">
            {page.lead}
          </p>
        </div>
      </section>

      {/* Philosophy & Craft Split */}
      <section className="py-24 sm:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-4">
              <p className="micro-label text-[#B99A67]">{page.philosophyTitle}</p>
              <p className="text-base sm:text-lg text-[#17191C]/85 leading-relaxed">
                {page.philosophyBody}
              </p>
            </div>
            <div className="space-y-4 pt-6 border-t border-[#17191C]/12">
              <p className="micro-label text-[#B99A67]">{page.craftTitle}</p>
              <p className="text-sm sm:text-base text-[#77736D] leading-relaxed">
                {page.craftBody}
              </p>
            </div>
            <div className="bg-white border border-[#D8CBB8] p-6 space-y-2">
              <p className="micro-label text-[#B99A67]">{page.milestonesTitle}</p>
              <p className="text-xs sm:text-sm text-[#77736D] leading-relaxed">
                {page.milestonesNote}
              </p>
            </div>
            <ArchButton href={localeHref(locale, "/products")} variant="obsidian">
              {copy.hero.primaryCta}
            </ArchButton>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden bg-[#17191C] aspect-[4/5]">
              <img
                src={assetPath("/images/about-architecture.jpg")}
                alt={page.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="bg-white py-24 border-t border-[#17191C]/8">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="micro-label text-[#B99A67] mb-4">{copy.whyGts.label}</p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-light mb-14">
            {copy.whyGts.heading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {copy.whyGts.items.map((item) => (
              <div key={item.title} className="border-t border-[#17191C]/15 pt-6 space-y-4">
                <div className="text-[#B99A67]">
                  <ArchIcon name={item.icon} className="w-7 h-7" />
                </div>
                <h3 className="font-editorial text-2xl font-normal">{item.title}</h3>
                <p className="text-sm text-[#77736D] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection locale={locale} />
    </div>
  );
}
