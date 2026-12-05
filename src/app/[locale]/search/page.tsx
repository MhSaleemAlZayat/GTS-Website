import { isValidLocale, Locale } from "@/lib/i18n";
import { GlobalSearchClient } from "@/components/search/GlobalSearchClient";

export default async function SearchPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "en";
  return <GlobalSearchClient locale={locale} />;
}
