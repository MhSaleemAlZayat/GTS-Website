"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Locale, localeHref } from "@/lib/i18n";
import { SITE_COPY } from "@/content/uiCopy";
import { CATALOG_DATA } from "@/content/catalogData";
import { ArchButton } from "@/components/ui/ArchButton";

export function QuoteForm({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale].pages.quotePage;
  const contactCopy = SITE_COPY[locale].pages.contactPage;
  const categories = CATALOG_DATA[locale].categories;

  const [selectedSolutions, setSelectedSolutions] = useState<string[]>([
    categories[0].slug,
  ]);
  const [submitted, setSubmitted] = useState(false);

  const toggleSolution = (slug: string) => {
    setSelectedSolutions((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white border border-[#B99A67] p-8 sm:p-12 space-y-5">
        <CheckCircle2 className="w-10 h-10 text-[#B99A67]" strokeWidth={1.5} />
        <h2 className="font-editorial text-4xl font-light text-[#17191C]">
          {copy.successTitle}
        </h2>
        <p className="text-base text-[#77736D] leading-relaxed max-w-xl">
          {copy.successBody}
        </p>
        <div className="pt-4">
          <ArchButton href={localeHref(locale, "/products")} variant="obsidian">
            {SITE_COPY[locale].hero.primaryCta}
          </ArchButton>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label={copy.title}
      className="bg-white border border-[#D8CBB8] p-8 sm:p-12 space-y-8"
    >
      {/* Contact Identity */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="space-y-2">
          <label htmlFor="quote-name" className="micro-label text-[#77736D] block">
            {contactCopy.nameLabel} *
          </label>
          <input
            id="quote-name"
            type="text"
            required
            className="w-full border border-[#17191C]/20 bg-[#F2EEE6]/35 px-4 py-3 text-sm text-[#17191C] focus:border-[#B99A67] focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="quote-email" className="micro-label text-[#77736D] block">
            {contactCopy.emailInputLabel} *
          </label>
          <input
            id="quote-email"
            type="email"
            required
            className="w-full border border-[#17191C]/20 bg-[#F2EEE6]/35 px-4 py-3 text-sm text-[#17191C] focus:border-[#B99A67] focus:outline-none"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="quote-phone" className="micro-label text-[#77736D] block">
            {contactCopy.phoneInputLabel} *
          </label>
          <input
            id="quote-phone"
            type="tel"
            required
            className="w-full border border-[#17191C]/20 bg-[#F2EEE6]/35 px-4 py-3 text-sm text-[#17191C] focus:border-[#B99A67] focus:outline-none"
          />
        </div>
      </div>

      {/* Required Solutions (Accessible Checkbox Cards) */}
      <fieldset className="space-y-3">
        <legend className="micro-label text-[#77736D]">{copy.solutionsLabel} *</legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          {categories.map((cat) => {
            const active = selectedSolutions.includes(cat.slug);
            return (
              <label
                key={cat.slug}
                className={`flex items-center gap-3 p-4 border cursor-pointer transition-colors ${
                  active
                    ? "border-[#17191C] bg-[#17191C] text-white"
                    : "border-[#17191C]/15 bg-[#F2EEE6]/30 text-[#17191C] hover:border-[#B99A67]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => toggleSolution(cat.slug)}
                  className="accent-[#B99A67] w-4 h-4"
                />
                <span className="text-xs font-medium tracking-[0.06em]">
                  {cat.title}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Project Specs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="space-y-2">
          <label htmlFor="quote-sector" className="micro-label text-[#77736D] block">
            {copy.projectTypeLabel} *
          </label>
          <select
            id="quote-sector"
            required
            className="w-full border border-[#17191C]/20 bg-[#F2EEE6]/35 px-4 py-3 text-sm text-[#17191C] focus:border-[#B99A67] focus:outline-none"
          >
            {copy.projectTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="quote-area" className="micro-label text-[#77736D] block">
            {copy.areaLabel}
          </label>
          <input
            id="quote-area"
            type="number"
            min={10}
            placeholder="e.g. 250"
            className="w-full border border-[#17191C]/20 bg-[#F2EEE6]/35 px-4 py-3 text-sm text-[#17191C] focus:border-[#B99A67] focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="quote-location" className="micro-label text-[#77736D] block">
            {copy.locationLabel}
          </label>
          <input
            id="quote-location"
            type="text"
            placeholder={locale === "ar" ? "القاهرة / الجيزة / الساحل..." : "Cairo / Giza / New Capital..."}
            className="w-full border border-[#17191C]/20 bg-[#F2EEE6]/35 px-4 py-3 text-sm text-[#17191C] focus:border-[#B99A67] focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="quote-timeline" className="micro-label text-[#77736D] block">
            {copy.timelineLabel}
          </label>
          <select
            id="quote-timeline"
            className="w-full border border-[#17191C]/20 bg-[#F2EEE6]/35 px-4 py-3 text-sm text-[#17191C] focus:border-[#B99A67] focus:outline-none"
          >
            {copy.timelines.map((tl) => (
              <option key={tl} value={tl}>
                {tl}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Notes */}
      <div className="space-y-2">
        <label htmlFor="quote-notes" className="micro-label text-[#77736D] block">
          {copy.notesLabel}
        </label>
        <textarea
          id="quote-notes"
          rows={4}
          className="w-full border border-[#17191C]/20 bg-[#F2EEE6]/35 px-4 py-3 text-sm text-[#17191C] focus:border-[#B99A67] focus:outline-none"
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#17191C]/10">
        <span className="text-xs text-[#77736D]">{copy.stepNote}</span>
        <ArchButton type="submit" variant="gold">
          {copy.submitButton}
        </ArchButton>
      </div>
    </form>
  );
}
