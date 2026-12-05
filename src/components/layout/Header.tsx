"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Search, X, ArrowUpRight, ArrowUpLeft } from "lucide-react";
import { Locale, localeHref, switchLocalePath } from "@/lib/i18n";
import { SITE_COPY } from "@/content/uiCopy";
import { CATALOG_DATA } from "@/content/catalogData";
import { GtsLogo } from "@/components/ui/GtsLogo";

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const copy = SITE_COPY[locale];
  const categories = CATALOG_DATA[locale].categories;
  const isRtl = locale === "ar";
  const targetLocale: Locale = isRtl ? "en" : "ar";

  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Pages with full-bleed dark hero start transparent; others start solid charcoal
  const isTransparentTopRoute =
    pathname === `/${locale}` ||
    pathname === `/${locale}/` ||
    pathname === `/${locale}/about` ||
    pathname === `/${locale}/catalogue`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProductsOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const solidHeader = scrolled || !isTransparentTopRoute || productsOpen;
  const ArrowCorner = isRtl ? ArrowUpLeft : ArrowUpRight;

  const navLinks = [
    { label: copy.nav.home, href: localeHref(locale, "/") },
    { label: copy.nav.about, href: localeHref(locale, "/about") },
    { label: copy.nav.projects, href: localeHref(locale, "/projects") },
    { label: copy.nav.catalogue, href: localeHref(locale, "/catalogue") },
    { label: copy.nav.inspiration, href: localeHref(locale, "/inspiration") },
    { label: copy.nav.contact, href: localeHref(locale, "/contact") },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          solidHeader
            ? "bg-[#25272A]/95 backdrop-blur-md border-b border-white/10 py-3.5"
            : "bg-gradient-to-b from-[#17191C]/80 to-transparent py-5"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          <GtsLogo locale={locale} variant="light" />

          {/* Desktop Navigation */}
          <nav
            aria-label={isRtl ? "القائمة الرئيسية" : "Primary Navigation"}
            className="hidden xl:flex items-center gap-7"
          >
            <Link
              href={navLinks[0].href}
              className={`text-[13px] tracking-[0.06em] transition-colors ${
                pathname === navLinks[0].href
                  ? "text-[#B99A67]"
                  : "text-white/85 hover:text-[#B99A67]"
              }`}
            >
              {navLinks[0].label}
            </Link>

            <Link
              href={navLinks[1].href}
              className={`text-[13px] tracking-[0.06em] transition-colors ${
                pathname === navLinks[1].href
                  ? "text-[#B99A67]"
                  : "text-white/85 hover:text-[#B99A67]"
              }`}
            >
              {navLinks[1].label}
            </Link>

            {/* Products Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setProductsOpen((prev) => !prev)}
                aria-expanded={productsOpen}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1.5 text-[13px] tracking-[0.06em] transition-colors cursor-pointer py-1 ${
                  pathname.includes("/products") || productsOpen
                    ? "text-[#B99A67]"
                    : "text-white/85 hover:text-[#B99A67]"
                }`}
              >
                <span>{copy.nav.products}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    productsOpen ? "rotate-180 text-[#B99A67]" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {productsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute top-full pt-4 w-[680px] ${
                      isRtl ? "right-1/2 translate-x-1/2" : "left-1/2 -translate-x-1/2"
                    }`}
                  >
                    <div className="bg-[#17191C] border border-white/12 shadow-2xl p-6">
                      <div className="grid grid-cols-2 gap-4">
                        {categories.map((cat) => (
                          <Link
                            key={cat.slug}
                            href={localeHref(locale, `/products/${cat.slug}`)}
                            className="group flex items-start gap-4 p-3 border border-transparent hover:border-[#B99A67]/40 hover:bg-[#25272A]/60 transition-all duration-300"
                          >
                            <div className="w-16 h-16 shrink-0 overflow-hidden bg-[#25272A]">
                              <img
                                src={cat.image}
                                alt={cat.title}
                                className="w-full h-full object-cover arch-image-zoom"
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1 text-sm font-medium text-white group-hover:text-[#B99A67] transition-colors">
                                <span>{cat.title}</span>
                                <ArrowCorner className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                              </div>
                              <p className="mt-1 text-xs text-white/60 line-clamp-2 leading-relaxed">
                                {cat.tagline}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                        <span className="text-[11px] text-white/50">
                          {isRtl
                            ? "أنظمة معمارية متكاملة للأسقف والجدران والأرضيات والصوتيات"
                            : "Integrated architectural systems for refined interiors"}
                        </span>
                        <Link
                          href={localeHref(locale, "/products")}
                          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#B99A67] hover:text-white transition-colors"
                        >
                          <span>{copy.nav.allProducts}</span>
                          <ArrowCorner className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.slice(2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[13px] tracking-[0.06em] transition-colors ${
                  pathname.startsWith(link.href)
                    ? "text-[#B99A67]"
                    : "text-white/85 hover:text-[#B99A67]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href={localeHref(locale, "/search")}
              aria-label={copy.nav.search}
              className="p-2 text-white/80 hover:text-[#B99A67] transition-colors"
            >
              <Search className="w-4 h-4" strokeWidth={1.5} />
            </Link>

            <Link
              href={switchLocalePath(pathname, targetLocale)}
              className="px-2.5 py-1.5 text-xs border border-white/20 text-white/90 hover:border-[#B99A67] hover:text-[#B99A67] transition-colors"
            >
              {copy.nav.languageLabel}
            </Link>

            <Link
              href={localeHref(locale, "/request-quote")}
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 bg-[#B99A67] text-[#17191C] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#C8AD7E] transition-colors"
            >
              {copy.nav.requestQuote}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={isRtl ? "فتح القائمة" : "Open menu"}
              className="xl:hidden p-2 text-white hover:text-[#B99A67] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs xl:hidden"
            />
            <motion.aside
              initial={{ x: isRtl ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? "-100%" : "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={`fixed top-0 bottom-0 z-50 w-[86vw] max-w-[390px] bg-[#17191C] text-white border-white/10 flex flex-col xl:hidden ${
                isRtl ? "left-0 border-r" : "right-0 border-l"
              }`}
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                <GtsLogo locale={locale} variant="light" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label={isRtl ? "إغلاق القائمة" : "Close menu"}
                  className="p-2 text-white/80 hover:text-[#B99A67] cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-1">
                <Link
                  href={navLinks[0].href}
                  className="block py-3 text-base border-b border-white/8 hover:text-[#B99A67]"
                >
                  {navLinks[0].label}
                </Link>
                <Link
                  href={navLinks[1].href}
                  className="block py-3 text-base border-b border-white/8 hover:text-[#B99A67]"
                >
                  {navLinks[1].label}
                </Link>

                {/* Mobile Products Accordion */}
                <div className="border-b border-white/8">
                  <button
                    type="button"
                    onClick={() => setMobileProductsOpen((p) => !p)}
                    className="w-full flex items-center justify-between py-3 text-base hover:text-[#B99A67] cursor-pointer"
                  >
                    <span>{copy.nav.products}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileProductsOpen ? "rotate-180 text-[#B99A67]" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {mobileProductsOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pb-3 ps-4 space-y-2"
                      >
                        <Link
                          href={localeHref(locale, "/products")}
                          className="block py-1.5 text-sm text-[#B99A67]"
                        >
                          {copy.nav.allProducts}
                        </Link>
                        {categories.map((cat) => (
                          <Link
                            key={cat.slug}
                            href={localeHref(locale, `/products/${cat.slug}`)}
                            className="block py-1.5 text-sm text-white/75 hover:text-white"
                          >
                            {cat.title}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {navLinks.slice(2).map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block py-3 text-base border-b border-white/8 hover:text-[#B99A67]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="p-6 border-t border-white/10 space-y-3">
                <Link
                  href={localeHref(locale, "/request-quote")}
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 bg-[#B99A67] text-[#17191C] text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#C8AD7E]"
                >
                  {copy.nav.requestQuote}
                </Link>
                <div className="flex items-center justify-between text-xs text-white/60 pt-1">
                  <span>{copy.footer.phone}</span>
                  <Link
                    href={switchLocalePath(pathname, targetLocale)}
                    className="text-[#B99A67] hover:underline"
                  >
                    {copy.nav.languageLabel}
                  </Link>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
