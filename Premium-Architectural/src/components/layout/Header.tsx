"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight, ArrowUpLeft } from "lucide-react";
import { Locale, localeHref, switchLocalePath } from "@/lib/i18n";
import { PA_COPY } from "@/content/siteCopy";
import { PA_CATALOG } from "@/content/catalog";
import { GtsLogo } from "@/components/ui/GtsLogo";

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname() || `/${locale}`;
  const copy = PA_COPY[locale];
  const categories = PA_CATALOG[locale].categories;
  const isRtl = locale === "ar";
  const targetLocale: Locale = isRtl ? "en" : "ar";
  const CornerArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  const links = [
    { label: copy.nav.home, href: localeHref(locale, "/") },
    { label: copy.nav.about, href: localeHref(locale, "/about") },
    { label: copy.nav.projects, href: localeHref(locale, "/projects") },
    { label: copy.nav.catalogue, href: localeHref(locale, "/catalogue") },
    { label: copy.nav.inspiration, href: localeHref(locale, "/inspiration") },
    { label: copy.nav.contact, href: localeHref(locale, "/contact") },
  ];

  const isActive = (href: string) =>
    href === localeHref(locale, "/")
      ? pathname === href || pathname === `${href}/`
      : pathname.startsWith(href);

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E5E1D9] transition-shadow duration-300 ${
          scrolled ? "shadow-[0_4px_20px_rgba(37,39,42,0.06)]" : ""
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-4">
          <GtsLogo locale={locale} variant="dark" />

          {/* Desktop Nav */}
          <nav
            aria-label={isRtl ? "القائمة الرئيسية" : "Main navigation"}
            className="hidden xl:flex items-center gap-7"
          >
            <Link
              href={links[0].href}
              className={`text-[13.5px] font-medium py-1 border-b-2 transition-colors ${
                isActive(links[0].href)
                  ? "text-[#25272A] border-[#B99A67]"
                  : "text-[#25272A]/80 border-transparent hover:text-[#25272A] hover:border-[#B99A67]/50"
              }`}
            >
              {links[0].label}
            </Link>
            <Link
              href={links[1].href}
              className={`text-[13.5px] font-medium py-1 border-b-2 transition-colors ${
                isActive(links[1].href)
                  ? "text-[#25272A] border-[#B99A67]"
                  : "text-[#25272A]/80 border-transparent hover:text-[#25272A] hover:border-[#B99A67]/50"
              }`}
            >
              {links[1].label}
            </Link>

            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((p) => !p)}
                aria-expanded={dropdownOpen}
                className={`inline-flex items-center gap-1.5 text-[13.5px] font-medium py-1 border-b-2 transition-colors cursor-pointer ${
                  pathname.includes("/products") || dropdownOpen
                    ? "text-[#25272A] border-[#B99A67]"
                    : "text-[#25272A]/80 border-transparent hover:text-[#25272A]"
                }`}
              >
                <span>{copy.nav.products}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    dropdownOpen ? "rotate-180 text-[#B99A67]" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div
                  className={`absolute top-full pt-3 w-[640px] ${
                    isRtl ? "right-1/2 translate-x-1/2" : "left-1/2 -translate-x-1/2"
                  }`}
                >
                  <div className="bg-white border border-[#E5E1D9] shadow-xl p-5">
                    <div className="grid grid-cols-2 gap-3">
                      {categories.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={localeHref(locale, `/products/${cat.slug}`)}
                          className="group flex items-start gap-3.5 p-3 border border-transparent hover:border-[#E5E1D9] hover:bg-[#F7F5F0] transition-colors"
                        >
                          <img
                            src={cat.image}
                            alt={cat.title}
                            className="w-14 h-14 object-cover shrink-0 bg-[#F7F5F0]"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1 text-sm font-semibold text-[#25272A] group-hover:text-[#B99A67]">
                              <span>{cat.title}</span>
                              <CornerArrow className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100" />
                            </div>
                            <p className="mt-0.5 text-xs text-[#77736D] line-clamp-2">
                              {cat.description}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#E5E1D9] flex items-center justify-between">
                      <span className="text-xs text-[#77736D]">
                        {isRtl ? "جميع الأنظمة المعمارية" : "Complete architectural material range"}
                      </span>
                      <Link
                        href={localeHref(locale, "/products")}
                        className="text-xs font-semibold uppercase tracking-[0.1em] text-[#B99A67] hover:text-[#25272A]"
                      >
                        {copy.nav.allSolutions}
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {links.slice(2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[13.5px] font-medium py-1 border-b-2 transition-colors ${
                  isActive(link.href)
                    ? "text-[#25272A] border-[#B99A67]"
                    : "text-[#25272A]/80 border-transparent hover:text-[#25272A] hover:border-[#B99A67]/50"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <Link
              href={switchLocalePath(pathname, targetLocale)}
              className="px-3 py-1.5 text-xs font-medium border border-[#E5E1D9] text-[#25272A] hover:border-[#B99A67] hover:text-[#B99A67] transition-colors"
            >
              {copy.nav.languageSwitch}
            </Link>

            <Link
              href={localeHref(locale, "/contact#quote")}
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 bg-[#25272A] text-white text-xs font-semibold tracking-[0.1em] uppercase hover:bg-[#B99A67] transition-colors"
            >
              {copy.nav.requestQuote}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={isRtl ? "فتح القائمة" : "Open menu"}
              className="xl:hidden p-2 text-[#25272A] hover:text-[#B99A67] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <div
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-[#25272A]/45 backdrop-blur-xs"
          />
          <aside
            className={`absolute top-0 bottom-0 w-[85vw] max-w-[380px] bg-white border-[#E5E1D9] flex flex-col shadow-2xl ${
              isRtl ? "left-0 border-r" : "right-0 border-l"
            }`}
          >
            <div className="h-20 px-6 flex items-center justify-between border-b border-[#E5E1D9]">
              <GtsLogo locale={locale} variant="dark" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={isRtl ? "إغلاق" : "Close"}
                className="p-2 text-[#25272A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-1">
              {links.slice(0, 2).map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block py-3 text-sm font-medium text-[#25272A] border-b border-[#E5E1D9]"
                >
                  {l.label}
                </Link>
              ))}
              <div className="py-3 border-b border-[#E5E1D9]">
                <Link
                  href={localeHref(locale, "/products")}
                  className="block text-sm font-semibold text-[#25272A] mb-2"
                >
                  {copy.nav.products}
                </Link>
                <div className="ps-3 space-y-2">
                  {categories.map((c) => (
                    <Link
                      key={c.slug}
                      href={localeHref(locale, `/products/${c.slug}`)}
                      className="block text-xs text-[#77736D] hover:text-[#25272A]"
                    >
                      {c.title}
                    </Link>
                  ))}
                </div>
              </div>
              {links.slice(2).map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block py-3 text-sm font-medium text-[#25272A] border-b border-[#E5E1D9]"
                >
                  {l.label}
                </Link>
              ))}
            </div>
            <div className="p-6 border-t border-[#E5E1D9] space-y-3 bg-[#F7F5F0]">
              <Link
                href={localeHref(locale, "/contact#quote")}
                className="w-full inline-flex items-center justify-center px-5 py-3 bg-[#25272A] text-white text-xs font-semibold uppercase tracking-[0.1em]"
              >
                {copy.nav.requestQuote}
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
