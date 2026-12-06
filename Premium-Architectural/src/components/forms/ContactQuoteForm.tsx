"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Locale } from "@/lib/i18n";
import { PA_CATALOG } from "@/content/catalog";
import { PaButton } from "@/components/ui/Primitives";

export function ContactQuoteForm({ locale }: { locale: Locale }) {
  const isRtl = locale === "ar";
  const categories = PA_CATALOG[locale].categories;
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white border border-[#B99A67] p-8 sm:p-10 space-y-4">
        <CheckCircle2 className="w-9 h-9 text-[#B99A67]" />
        <h2 className="font-heading text-2xl font-semibold text-[#25272A]">
          {isRtl ? "تم استلام طلب عرض السعر بنجاح" : "Quotation Request Received"}
        </h2>
        <p className="text-sm text-[#77736D] leading-relaxed">
          {isRtl
            ? "شكراً لتواصلك مع GTS. سيقوم فريق الاستشارات الفنية بمراجعة تفاصيل مشروعك والتواصل معك قريباً."
            : "Thank you for contacting GTS. Our technical consultation team will review your project specifications and respond promptly."}
        </p>
      </div>
    );
  }

  return (
    <form
      id="quote"
      onSubmit={handleSubmit}
      className="bg-white border border-[#E5E1D9] p-7 sm:p-10 space-y-5"
    >
      <h2 className="font-heading text-2xl font-semibold text-[#25272A]">
        {isRtl ? "نموذج طلب عرض سعر واستشارة" : "Quotation & Consultation Form"}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="pa-name" className="text-xs font-semibold uppercase tracking-[0.08em] text-[#77736D] block">
            {isRtl ? "الاسم الكامل *" : "Full Name *"}
          </label>
          <input
            id="pa-name"
            type="text"
            required
            className="w-full bg-[#F7F5F0] border border-[#E5E1D9] px-3.5 py-2.5 text-sm focus:border-[#B99A67] focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="pa-phone" className="text-xs font-semibold uppercase tracking-[0.08em] text-[#77736D] block">
            {isRtl ? "رقم الهاتف *" : "Phone *"}
          </label>
          <input
            id="pa-phone"
            type="tel"
            required
            className="w-full bg-[#F7F5F0] border border-[#E5E1D9] px-3.5 py-2.5 text-sm focus:border-[#B99A67] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="pa-email" className="text-xs font-semibold uppercase tracking-[0.08em] text-[#77736D] block">
            {isRtl ? "البريد الإلكتروني *" : "Email *"}
          </label>
          <input
            id="pa-email"
            type="email"
            required
            className="w-full bg-[#F7F5F0] border border-[#E5E1D9] px-3.5 py-2.5 text-sm focus:border-[#B99A67] focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="pa-type" className="text-xs font-semibold uppercase tracking-[0.08em] text-[#77736D] block">
            {isRtl ? "نوع المشروع *" : "Project Type *"}
          </label>
          <select
            id="pa-type"
            required
            className="w-full bg-[#F7F5F0] border border-[#E5E1D9] px-3.5 py-2.5 text-sm focus:border-[#B99A67] focus:outline-none"
          >
            <option value="Residential">{isRtl ? "سكني" : "Residential"}</option>
            <option value="Commercial">{isRtl ? "تجاري" : "Commercial"}</option>
            <option value="Hospitality">{isRtl ? "ضيافة وفنادق" : "Hospitality"}</option>
            <option value="Office">{isRtl ? "مكاتب إدارية" : "Office"}</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="pa-location" className="text-xs font-semibold uppercase tracking-[0.08em] text-[#77736D] block">
            {isRtl ? "الموقع" : "Location"}
          </label>
          <input
            id="pa-location"
            type="text"
            placeholder={isRtl ? "القاهرة / الجيزة..." : "Cairo / Giza..."}
            className="w-full bg-[#F7F5F0] border border-[#E5E1D9] px-3.5 py-2.5 text-sm focus:border-[#B99A67] focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="pa-area" className="text-xs font-semibold uppercase tracking-[0.08em] text-[#77736D] block">
            {isRtl ? "المساحة التقريبية (م²)" : "Approximate Area (m²)"}
          </label>
          <input
            id="pa-area"
            type="number"
            min={10}
            placeholder="200"
            className="w-full bg-[#F7F5F0] border border-[#E5E1D9] px-3.5 py-2.5 text-sm focus:border-[#B99A67] focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="pa-product" className="text-xs font-semibold uppercase tracking-[0.08em] text-[#77736D] block">
            {isRtl ? "المنتج المطلوب" : "Product of Interest"}
          </label>
          <select
            id="pa-product"
            className="w-full bg-[#F7F5F0] border border-[#E5E1D9] px-3.5 py-2.5 text-sm focus:border-[#B99A67] focus:outline-none"
          >
            {categories.map((c) => (
              <option key={c.slug} value={c.title}>
                {c.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="pa-msg" className="text-xs font-semibold uppercase tracking-[0.08em] text-[#77736D] block">
          {isRtl ? "الرسالة وتفاصيل المشروع *" : "Message & Project Details *"}
        </label>
        <textarea
          id="pa-msg"
          rows={4}
          required
          className="w-full bg-[#F7F5F0] border border-[#E5E1D9] px-3.5 py-2.5 text-sm focus:border-[#B99A67] focus:outline-none"
        />
      </div>

      <PaButton type="submit" variant="charcoal">
        {isRtl ? "إرسال طلب عرض السعر" : "Submit Quotation Request"}
      </PaButton>
    </form>
  );
}
