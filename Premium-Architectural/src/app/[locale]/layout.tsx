import { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDirection, isValidLocale, LOCALES, Locale } from "@/lib/i18n";
import { PA_COPY } from "@/content/siteCopy";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LocaleSync } from "@/components/layout/LocaleSync";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isValidLocale(locale) ? locale : "en";
  return {
    title: PA_COPY[safe].meta.title,
    description: PA_COPY[safe].meta.description,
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
  if (!isValidLocale(locale)) notFound();
  const dir = getDirection(locale);

  return (
    <div dir={dir} lang={locale} className="min-h-screen flex flex-col bg-[#F7F5F0]">
      <LocaleSync locale={locale} dir={dir} />
      <Header locale={locale} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} />
    </div>
  );
}
