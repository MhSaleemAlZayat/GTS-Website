"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Locale } from "@/lib/i18n";
import { SITE_COPY } from "@/content/uiCopy";
import { ArchButton } from "@/components/ui/ArchButton";

export function ContactForm({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale].pages.contactPage;
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white border border-[#B99A67] p-8 sm:p-10 space-y-4">
        <CheckCircle2 className="w-8 h-8 text-[#B99A67]" strokeWidth={1.5} />
        <h3 className="font-editorial text-3xl font-light text-[#17191C]">
          {locale === "ar" ? "تم استلام رسالتك" : "Inquiry Received"}
        </h3>
        <p className="text-sm text-[#77736D] leading-relaxed">{copy.successMessage}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#D8CBB8] p-8 sm:p-10 space-y-6"
    >
      <h2 className="font-editorial text-3xl font-light text-[#17191C]">
        {copy.formTitle}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="contact-name" className="micro-label text-[#77736D] block">
            {copy.nameLabel} *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            className="w-full border border-[#17191C]/20 bg-[#F2EEE6]/40 px-4 py-3 text-sm text-[#17191C] focus:border-[#B99A67] focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="contact-email" className="micro-label text-[#77736D] block">
            {copy.emailInputLabel} *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            className="w-full border border-[#17191C]/20 bg-[#F2EEE6]/40 px-4 py-3 text-sm text-[#17191C] focus:border-[#B99A67] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="contact-phone" className="micro-label text-[#77736D] block">
            {copy.phoneInputLabel}
          </label>
          <input
            id="contact-phone"
            type="tel"
            className="w-full border border-[#17191C]/20 bg-[#F2EEE6]/40 px-4 py-3 text-sm text-[#17191C] focus:border-[#B99A67] focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="contact-subject" className="micro-label text-[#77736D] block">
            {copy.subjectLabel} *
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            className="w-full border border-[#17191C]/20 bg-[#F2EEE6]/40 px-4 py-3 text-sm text-[#17191C] focus:border-[#B99A67] focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-message" className="micro-label text-[#77736D] block">
          {copy.messageLabel} *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          className="w-full border border-[#17191C]/20 bg-[#F2EEE6]/40 px-4 py-3 text-sm text-[#17191C] focus:border-[#B99A67] focus:outline-none"
        />
      </div>

      <ArchButton type="submit" variant="obsidian">
        {copy.submitButton}
      </ArchButton>
    </form>
  );
}
