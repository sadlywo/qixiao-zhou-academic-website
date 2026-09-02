"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search } from "lucide-react";

import { LocalizedText } from "@/components/LocalizedText";
import { PublicationItem } from "@/components/PublicationItem";
import { getLocalizedText, useLocale } from "@/components/useLocale";
import { homeCopy } from "@/data/home-copy";
import type { Publication, PublicationType } from "@/data/types";
import {
  filterPublications,
  getPublicationTags,
  getPublicationTypes,
  getPublicationYears
} from "@/lib/publications";

export function PublicationExplorer({ publications }: { publications: Publication[] }) {
  const locale = useLocale();
  const [year, setYear] = useState("all");
  const [type, setType] = useState<PublicationType | "all">("all");
  const [keyword, setKeyword] = useState("");

  const years = useMemo(() => getPublicationYears(publications), [publications]);
  const types = useMemo(() => getPublicationTypes(publications), [publications]);
  const tags = useMemo(() => getPublicationTags(publications).slice(0, 10), [publications]);
  const filtered = useMemo(
    () => filterPublications(publications, { year, type, keyword }),
    [keyword, publications, type, year]
  );
  const copy = homeCopy.publicationExplorer;

  return (
    <section aria-label={getLocalizedText(copy.aria, locale)}>
      <div className="border-b border-slate-200 pb-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_180px_200px_auto] lg:items-end">
          <label className="block">
            <span className="text-sm font-medium text-ink">
              <LocalizedText text={copy.keyword} />
            </span>
            <span className="mt-2 flex items-center gap-2 rounded-sm border border-slate-300 bg-white px-3 py-2 focus-within:border-slate-500">
              <Search aria-hidden="true" size={17} className="text-muted" />
              <input
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                placeholder={getLocalizedText(copy.placeholder, locale)}
                className="w-full border-0 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
              />
            </span>
          </label>

          <label className="block">
            <span className="text-sm font-medium text-ink">
              <LocalizedText text={copy.year} />
            </span>
            <select
              value={year}
              onChange={(event) => setYear(event.target.value)}
              className="mt-2 w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-sm text-ink outline-none transition focus:border-slate-500"
            >
              <option value="all">{getLocalizedText(copy.allYears, locale)}</option>
              {years.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-medium text-ink">
              <LocalizedText text={copy.type} />
            </span>
            <select
              value={type}
              onChange={(event) => setType(event.target.value as PublicationType | "all")}
              className="mt-2 w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-sm text-ink outline-none transition focus:border-slate-500"
            >
              <option value="all">{getLocalizedText(copy.allTypes, locale)}</option>
              {types.map((item) => (
                <option key={item} value={item}>
                  {getLocalizedText(homeCopy.labels.publicationTypes[item], locale)}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={() => {
              setYear("all");
              setType("all");
              setKeyword("");
            }}
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-500 hover:text-slate-900"
          >
            <RotateCcw aria-hidden="true" size={16} />
            <LocalizedText text={copy.reset} />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setKeyword(tag)}
              className="rounded-sm bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200 transition hover:bg-slate-100"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-b border-slate-200 pb-2 text-sm text-slate-500">
        <p>
          {locale === "zh"
            ? `${filtered.length}${copy.countPlural.zh}`
            : `${filtered.length} ${filtered.length === 1 ? copy.countSingular.en : copy.countPlural.en}`}
        </p>
        <p>
          <LocalizedText text={copy.sorted} />
        </p>
      </div>

      <div>
        {filtered.map((publication) => (
          <PublicationItem key={publication.id} publication={publication} />
        ))}
      </div>
    </section>
  );
}
