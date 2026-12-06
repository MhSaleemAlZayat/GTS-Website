import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { isValidLocale, Locale } from "@/lib/i18n";
import { PA_COPY } from "@/content/siteCopy";
import { ContactQuoteForm } from "@/components/forms/ContactQuoteForm";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const isRtl = locale === "ar";
  const copy = PA_COPY[locale];

  return (
    <div className="bg-[#F7F5F0] text-[#25272A] py-14 sm:py-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="arch-label text-[#B99A67]">
            {isRtl ? "التواصل وطلب عرض السعر" : "CONTACT & QUOTATION"}
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-semibold">
            {isRtl ? "تواصل مع فريق GTS" : "Discuss Your Next Project"}
          </h1>
          <p className="text-sm sm:text-base text-[#77736D]">
            {isRtl
              ? "شاركنا تفاصيل مشروعك للحصول على استشارة فنية وعرض سعر مخصص من فريقنا في ميدان الجيزة."
              : "Connect with our architectural consultation team in Giza Square for product specifications, samples, and tailored quotations."}
          </p>
        </div>

        {/* Two-Column Desktop Layout: Left Company Info / Right Quotation Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 bg-white border border-[#E5E1D9] p-7 sm:p-9 space-y-6">
            <h2 className="font-heading text-xl font-semibold text-[#25272A]">
              {copy.footer.contact}
            </h2>
            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3.5 pb-4 border-b border-[#E5E1D9]">
                <MapPin className="w-5 h-5 text-[#B99A67] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase text-[#77736D]">
                    {isRtl ? "العنوان" : "Address"}
                  </p>
                  <p className="mt-1 text-[#25272A] font-medium">{copy.footer.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 pb-4 border-b border-[#E5E1D9]">
                <Phone className="w-5 h-5 text-[#B99A67] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase text-[#77736D]">
                    {isRtl ? "الهاتف" : "Phone"}
                  </p>
                  <a href="tel:+201013363881" dir="ltr" className="mt-1 block text-[#25272A] font-medium hover:text-[#B99A67]">
                    {copy.footer.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5 pb-4 border-b border-[#E5E1D9]">
                <Mail className="w-5 h-5 text-[#B99A67] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase text-[#77736D]">
                    {isRtl ? "البريد الإلكتروني" : "Email"}
                  </p>
                  <a href="mailto:info@gts-eg.com" className="mt-1 block text-[#25272A] font-medium hover:text-[#B99A67]">
                    {copy.footer.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#B99A67] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase text-[#77736D]">
                    {isRtl ? "ساعات العمل" : "Working Hours"}
                  </p>
                  <p className="mt-1 text-xs text-[#77736D]">
                    {isRtl
                      ? "[خانة نموذجية — يرجى تأكيد مواعيد العمل الرسمية لـ GTS]"
                      : "[Placeholder — Confirm Official GTS Working Hours]"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactQuoteForm locale={locale} />
          </div>
        </div>
      </div>
    </div>
  );
}
