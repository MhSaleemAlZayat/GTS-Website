"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Locale, localeHref } from "@/lib/i18n";
import { PA_COPY } from "@/content/siteCopy";
import { PA_CATALOG } from "@/content/catalog";
import { GtsLogo } from "@/components/ui/GtsLogo";

export function Footer({ locale }: { locale: Locale }) {
  const copy = PA_COPY[locale];
  const categories = PA_CATALOG[locale].categories;
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#20252B] text-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="lg:col-span-4 space-y-5">
            <GtsLogo locale={locale} variant="light" />
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              {copy.footer.description}
            </p>
            <div className="flex items-center gap-4 pt-1 text-xs text-white/60">
              {["LinkedIn", "Instagram", "Facebook"].map((s) => (
                <a
                  key={s}
                  href="https://gts-eg.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B99A67] transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="arch-label text-[#B99A67]">{copy.footer.mainNav}</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link href={localeHref(locale, "/")} className="hover:text-white">{copy.nav.home}</Link></li>
              <li><Link href={localeHref(locale, "/about")} className="hover:text-white">{copy.nav.about}</Link></li>
              <li><Link href={localeHref(locale, "/projects")} className="hover:text-white">{copy.nav.projects}</Link></li>
              <li><Link href={localeHref(locale, "/catalogue")} className="hover:text-white">{copy.nav.catalogue}</Link></li>
              <li><Link href={localeHref(locale, "/inspiration")} className="hover:text-white">{copy.nav.inspiration}</Link></li>
              <li><Link href={localeHref(locale, "/contact")} className="hover:text-white">{copy.nav.contact}</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="arch-label text-[#B99A67]">{copy.footer.productNav}</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={localeHref(locale, `/products/${c.slug}`)} className="hover:text-white">
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-3">
              <h3 className="arch-label text-[#B99A67]">{copy.footer.contact}</h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#B99A67] shrink-0 mt-0.5" />
                  <span>{copy.footer.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#B99A67] shrink-0" />
                  <a href="tel:+201013363881" dir="ltr" className="hover:text-white">
                    {copy.footer.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#B99A67] shrink-0" />
                  <a href="mailto:info@gts-eg.com" className="hover:text-white">
                    {copy.footer.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h4 className="arch-label text-white/85">{copy.footer.newsletter}</h4>
              {done ? (
                <p className="text-xs text-[#D8CBB8] border border-[#B99A67]/40 px-3.5 py-2.5">
                  {copy.footer.newsletterDone}
                </p>
              ) : (
                <form onSubmit={onSubmit} className="flex">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.footer.newsletterPlaceholder}
                    className="flex-1 min-w-0 bg-white/8 border border-white/15 px-3.5 py-2.5 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-[#B99A67]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-[#B99A67] text-white text-xs font-semibold uppercase tracking-[0.1em] hover:bg-[#A68755] cursor-pointer shrink-0"
                  >
                    {copy.footer.newsletterBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} {copy.footer.copyright}</p>
          <p>https://gts-eg.com/</p>
        </div>
      </div>
    </footer>
  );
}
