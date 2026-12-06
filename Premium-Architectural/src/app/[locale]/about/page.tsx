import { Check } from "lucide-react";
import { isValidLocale, Locale } from "@/lib/i18n";
import { assetPath } from "@/lib/assets";
import { PA_COPY } from "@/content/siteCopy";
import { FinalCta } from "@/components/layout/FinalCta";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  const isRtl = locale === "ar";
  const copy = PA_COPY[locale];

  const values = isRtl
    ? ["الدقة المعمارية", "جودة الخامات", "الوضوح الفني", "الالتزام بالتنفيذ"]
    : ["Architectural Precision", "Material Quality", "Technical Clarity", "Reliable Execution"];

  const expertise = isRtl
    ? [
        "أنظمة الأسقف الجبسية والفواصل الظلية",
        "الأسقف المشدودة والإضاءة المدمجة",
        "الألواح الجدارية الديكورية ثلاثية الأبعاد",
        "أرضيات الباركيه والفينيل والإيبوكسي والسجاد",
        "المعالجات الصوتية للمكاتب والفنادق",
      ]
    : [
        "Gypsum Board & Shadow-Gap Ceiling Systems",
        "Tensioned Stretch Ceilings & Integrated Lighting",
        "3D Decorative Wall Panels & Mineral Finishes",
        "Parquet, Vinyl, Epoxy & Hospitality Flooring",
        "Architectural Acoustic Assemblies",
      ];

  return (
    <div className="bg-[#F7F5F0] text-[#25272A]">
      {/* Light Corporate Header */}
      <section className="bg-white border-b border-[#E5E1D9] py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="arch-label text-[#B99A67]">{copy.about.label}</p>
            <h1 className="font-heading text-3xl sm:text-5xl font-semibold leading-tight">
              {copy.about.heading}
            </h1>
            <p className="text-base text-[#25272A]/85 leading-relaxed">
              {copy.about.intro}
            </p>
            <p className="text-sm sm:text-base text-[#77736D] leading-relaxed">
              {copy.about.body}
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="bg-[#F7F5F0] border border-[#E5E1D9] p-2.5">
              <img
                src={assetPath("/images/about-architecture.jpg")}
                alt={copy.about.heading}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* History, Mission & Vision */}
      <section className="py-16 sm:py-20 border-b border-[#E5E1D9]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#E5E1D9] p-7 space-y-3">
            <p className="arch-label text-[#B99A67]">{isRtl ? "التاريخ والنشأة" : "Company History"}</p>
            <p className="text-sm text-[#77736D] leading-relaxed">
              {isRtl
                ? "تعمل GTS – جلوبال تريدنج سيرفيسز من مقرها في ميدان الجيزة بمصر في مجال أنظمة الأسقف الحديثة ومواد الديكور واستيراد وتصدير خامات التشطيب. [خانة مخصصة لإدراج سنة التأسيس الموثقة]."
                : "Operating from Giza Square, Egypt, GTS – Global Trading Services specializes in modern ceiling decoration, interior finishes, and the import/export of architectural materials. [Placeholder for verified founding year and timeline]."}
            </p>
          </div>
          <div className="bg-white border border-[#E5E1D9] p-7 space-y-3">
            <p className="arch-label text-[#B99A67]">{isRtl ? "رسالتنا" : "Our Mission"}</p>
            <p className="text-sm text-[#77736D] leading-relaxed">
              {isRtl
                ? "تمكين المعماريين وملاك المشاريع من تنفيذ مساحات داخلية متميزة عبر أنظمة مواد عالية الجودة واستشارات فنية موثوقة."
                : "Empower architects, designers, and property owners with dependable ceiling, wall, flooring, and acoustic systems backed by practical technical consultation."}
            </p>
          </div>
          <div className="bg-white border border-[#E5E1D9] p-7 space-y-3">
            <p className="arch-label text-[#B99A67]">{isRtl ? "رؤيتنا" : "Our Vision"}</p>
            <p className="text-sm text-[#77736D] leading-relaxed">
              {isRtl
                ? "أن نكون المرجع الأول لحلول الأسقف المعمارية والتشطيبات الديكورية الحديثة في مصر والمنطقة."
                : "Serve as a trusted regional benchmark for contemporary architectural ceiling systems and refined interior finishing solutions."}
            </p>
          </div>
        </div>
      </section>

      {/* Core Values & Areas of Expertise */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E5E1D9]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-5">
            <p className="arch-label text-[#B99A67]">{isRtl ? "القيم الأساسية" : "CORE VALUES"}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((v, i) => (
                <div key={v} className="bg-[#F7F5F0] border border-[#E5E1D9] p-5">
                  <span className="text-xs font-bold text-[#B99A67]">0{i + 1}</span>
                  <h3 className="mt-1 font-heading text-base font-semibold">{v}</h3>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="arch-label text-[#B99A67]">{isRtl ? "مجالات الخبرة" : "AREAS OF EXPERTISE"}</p>
            <ul className="space-y-3">
              {expertise.map((e) => (
                <li key={e} className="flex items-start gap-3 text-sm text-[#25272A] bg-[#F7F5F0] border border-[#E5E1D9] px-4 py-3">
                  <Check className="w-4 h-4 text-[#B99A67] shrink-0 mt-0.5" />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Verified Statistics & Partners Placeholder */}
      <section className="bg-[#D8CBB8]/40 py-14 border-b border-[#E5E1D9]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E5E1D9] p-6 space-y-2">
            <p className="arch-label text-[#B99A67]">
              {isRtl ? "الإحصائيات الموثقة" : "Verified Company Statistics"}
            </p>
            <p className="text-xs sm:text-sm text-[#77736D]">
              {isRtl
                ? "مساحة مخصصة لإدراج سنوات الخبرة الرسمية وعدد المشاريع المنجزة لـ GTS (دون أي أرقام مختلقة)."
                : "Reserved for verified GTS years of operation and completed project figures (no statistics have been fabricated)."}
            </p>
          </div>
          <div className="bg-white border border-[#E5E1D9] p-6 space-y-2">
            <p className="arch-label text-[#B99A67]">
              {isRtl ? "الشركاء والشهادات" : "Partners & Certifications"}
            </p>
            <p className="text-xs sm:text-sm text-[#77736D]">
              {isRtl
                ? "مساحة مخصصة لشعارات الشركاء المعتمدين وشهادات الجودة الرسمية الخاصة بشركة GTS فور توفرها."
                : "Reserved for verified GTS supplier partnerships and official quality/ISO certifications once supplied."}
            </p>
          </div>
        </div>
      </section>

      <FinalCta locale={locale} />
    </div>
  );
}
