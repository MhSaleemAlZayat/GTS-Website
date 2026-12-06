"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Locale, localeHref } from "@/lib/i18n";
import { SITE_COPY } from "@/content/uiCopy";
import { CATALOG_DATA } from "@/content/catalogData";
import { GtsLogo } from "@/components/ui/GtsLogo";

export function Footer({ locale }: { locale: Locale }) {
  const copy = SITE_COPY[locale];
  const categories = CATALOG_DATA[locale].categories;
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#17191C] text-white border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <GtsLogo locale={locale} variant="light" />
            <p className="text-sm text-white/65 leading-relaxed max-w-sm">
              {copy.footer.intro}
            </p>
            <div className="flex items-center gap-4 pt-2">
              {["Instagram", "LinkedIn", "Facebook"].map((network) => (
                <a
                  key={network}
                  href="https://gts-eg.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs tracking-[0.12em] uppercase text-white/60 hover:text-[#B99A67] border-b border-transparent hover:border-[#B99A67] pb-0.5 transition-colors"
                >
                  {network}
                </a>
              ))}
            </div>
          </div>

          {/* Product Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="micro-label text-[#B99A67]">
              {copy.footer.productNavTitle}
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={localeHref(locale, `/products/${cat.slug}`)}
                    className="hover:text-white transition-colors"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={localeHref(locale, "/catalogue")}
                  className="hover:text-white transition-colors"
                >
                  {copy.nav.catalogue}
                </Link>
              </li>
            </ul>
          </div>

          {/* Main Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="micro-label text-[#B99A67]">
              {copy.footer.mainNavTitle}
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <Link href={localeHref(locale, "/")} className="hover:text-white transition-colors">
                  {copy.nav.home}
                </Link>
              </li>
              <li>
                <Link href={localeHref(locale, "/about")} className="hover:text-white transition-colors">
                  {copy.nav.about}
                </Link>
              </li>
              <li>
                <Link href={localeHref(locale, "/projects")} className="hover:text-white transition-colors">
                  {copy.nav.projects}
                </Link>
              </li>
              <li>
                <Link href={localeHref(locale, "/inspiration")} className="hover:text-white transition-colors">
                  {copy.nav.inspiration}
                </Link>
              </li>
              <li>
                <Link href={localeHref(locale, "/contact")} className="hover:text-white transition-colors">
                  {copy.nav.contact}
                </Link>
              </li>
              <li>
                <Link href={localeHref(locale, "/request-quote")} className="text-[#B99A67] hover:text-white transition-colors">
                  {copy.nav.requestQuote}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-4">
              <h3 className="micro-label text-[#B99A67]">
                {copy.footer.contactTitle}
              </h3>
              <ul className="space-y-3 text-sm text-white/70">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B99A67] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>{copy.footer.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#B99A67] shrink-0" strokeWidth={1.5} />
                  <a href="tel:+201013363881" dir="ltr" className="hover:text-white transition-colors">
                    {copy.footer.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#B99A67] shrink-0" strokeWidth={1.5} />
                  <a href="mailto:info@gts-eg.com" className="hover:text-white transition-colors">
                    {copy.footer.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="pt-2 space-y-3">
              <h4 className="micro-label text-white/80">
                {copy.footer.newsletterTitle}
              </h4>
              {subscribed ? (
                <p className="text-xs text-[#B99A67] border border-[#B99A67]/30 bg-[#B99A67]/5 px-4 py-3">
                  {copy.footer.newsletterSuccess}
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.footer.newsletterPlaceholder}
                    aria-label={copy.footer.newsletterPlaceholder}
                    className="flex-1 min-w-0 bg-[#25272A] border border-white/15 px-4 py-3 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#B99A67]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 bg-[#B99A67] text-[#17191C] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#C8AD7E] transition-colors cursor-pointer shrink-0"
                  >
                    {copy.footer.newsletterButton}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/45">
          <p>
            © {new Date().getFullYear()} {copy.footer.copyright}
          </p>
          <p>{copy.footer.verifiedNote}</p>
        </div>
      </div>
    </footer>
  );
}
