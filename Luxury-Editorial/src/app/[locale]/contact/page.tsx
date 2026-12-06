import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { isValidLocale, Locale } from "@/lib/i18n";
import { SITE_COPY } from "@/content/uiCopy";
import { ContactForm } from "@/components/forms/ContactForm";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const copy = SITE_COPY[locale];
  const page = copy.pages.contactPage;

  return (
    <div className="bg-[#F2EEE6] text-[#17191C] pt-36 pb-28 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-16">
          <p className="micro-label text-[#B99A67] mb-4">{page.eyebrow}</p>
          <h1 className="font-editorial text-4xl sm:text-6xl font-light leading-[1.08]">
            {page.title}
          </h1>
          <p className="mt-5 text-base text-[#77736D] leading-relaxed">
            {page.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Info Panel */}
          <div className="lg:col-span-5 bg-[#17191C] text-white p-8 sm:p-10 space-y-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4 pb-6 border-b border-white/10">
                <MapPin className="w-5 h-5 text-[#B99A67] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="micro-label text-[#B99A67] mb-1.5">{page.officeLabel}</p>
                  <p className="text-sm text-white/85">{copy.footer.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 pb-6 border-b border-white/10">
                <Phone className="w-5 h-5 text-[#B99A67] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="micro-label text-[#B99A67] mb-1.5">{page.phoneLabel}</p>
                  <a
                    href="tel:+201013363881"
                    dir="ltr"
                    className="text-sm text-white/85 hover:text-[#B99A67]"
                  >
                    {copy.footer.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 pb-6 border-b border-white/10">
                <Mail className="w-5 h-5 text-[#B99A67] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="micro-label text-[#B99A67] mb-1.5">{page.emailLabel}</p>
                  <a
                    href="mailto:info@gts-eg.com"
                    className="text-sm text-white/85 hover:text-[#B99A67]"
                  >
                    {copy.footer.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#B99A67] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="micro-label text-[#B99A67] mb-1.5">{page.hoursLabel}</p>
                  <p className="text-xs text-white/65">{page.hoursValue}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 text-[11px] text-white/45">
              {copy.footer.verifiedNote}
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm locale={locale} />
          </div>
        </div>
      </div>
    </div>
  );
}
