"use client";

import { Languages } from "lucide-react";
import { useEffect, useState } from "react";

import { defaultLocale, isLocale, localeNames } from "@/data/home-copy";
import type { Locale } from "@/data/types";

const storageKey = "qixiaozhou.locale";

function applyLocale(locale: Locale) {
  document.documentElement.dataset.lang = locale;
  document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
}

export function LanguageToggle() {
  const [locale, setLocale] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    const initialLocale = isLocale(stored) ? stored : defaultLocale;

    setLocale(initialLocale);
    applyLocale(initialLocale);
  }, []);

  function toggleLocale() {
    const nextLocale: Locale = locale === "zh" ? "en" : "zh";

    setLocale(nextLocale);
    window.localStorage.setItem(storageKey, nextLocale);
    applyLocale(nextLocale);
  }

  return (
    <button
      type="button"
      aria-label={locale === "zh" ? "Switch to English" : "切换到中文"}
      aria-pressed={locale === "en"}
      onClick={toggleLocale}
      className="inline-flex h-8 items-center gap-1 rounded-sm border border-slate-300 bg-white px-2 text-xs font-medium text-slate-600 transition hover:border-slate-500 hover:text-slate-900 focus-visible:outline-slate-500"
    >
      <Languages aria-hidden="true" size={14} />
      <span className={locale === "zh" ? "text-slate-900" : undefined}>{localeNames.zh}</span>
      <span className="text-slate-300">/</span>
      <span className={locale === "en" ? "text-slate-900" : undefined}>{localeNames.en}</span>
    </button>
  );
}
