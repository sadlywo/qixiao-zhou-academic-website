"use client";

import { useEffect, useState } from "react";

import { defaultLocale, isLocale } from "@/data/home-copy";
import type { Locale, LocalizedString } from "@/data/types";

export function getLocalizedText(text: LocalizedString, locale: Locale) {
  return text[locale];
}

export function useLocale() {
  const [locale, setLocale] = useState<Locale>(defaultLocale);

  useEffect(() => {
    function syncLocale() {
      const nextLocale = document.documentElement.dataset.lang ?? defaultLocale;
      setLocale(isLocale(nextLocale) ? nextLocale : defaultLocale);
    }

    syncLocale();

    const observer = new MutationObserver(syncLocale);
    observer.observe(document.documentElement, {
      attributeFilter: ["data-lang"],
      attributes: true
    });

    return () => observer.disconnect();
  }, []);

  return locale;
}
