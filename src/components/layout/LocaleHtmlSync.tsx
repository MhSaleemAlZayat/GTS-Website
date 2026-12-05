"use client";

import { useEffect } from "react";
import { Locale } from "@/lib/i18n";

export function LocaleHtmlSync({
  locale,
  dir,
}: {
  locale: Locale;
  dir: "ltr" | "rtl";
}) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  return null;
}
