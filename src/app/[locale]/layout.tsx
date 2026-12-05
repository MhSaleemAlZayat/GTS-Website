import { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDirection, isValidLocale, LOCALES, Locale } from "@/lib/i18n";
import { SITE_COPY } from "@/content/uiCopy";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { LocaleHtmlSync } from "@/components/layout/LocaleHtmlSync";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale: Locale = isValidLocale(locale) ? locale : "en";
  return {
    title: SITE_COPY[safeLocale].meta.title,
    description: SITE_COPY[safeLocale].meta.description,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dir = getDirection(locale);

  return (
    <div dir={dir} lang={locale} className="min-h-screen flex flex-col">
      <LocaleHtmlSync locale={locale} dir={dir} />
      <Header locale={locale} />
      <div className="flex-1">
        <PageTransition>{children}</PageTransition>
      </div>
      <Footer locale={locale} />
    </div>
  );
}
