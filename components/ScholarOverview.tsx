import { ExternalLink } from "lucide-react";

import { LocalizedText } from "@/components/LocalizedText";
import { scholarSnapshot } from "@/data/scholar";
import { cn } from "@/lib/cn";

export function ScholarOverview({ compact = false }: { compact?: boolean }) {
  const metrics = [
    { value: scholarSnapshot.totalCitations, label: { zh: "累计被引", en: "Citations" } },
    { value: scholarSnapshot.hIndex, label: { zh: "h-index", en: "h-index" } },
    { value: scholarSnapshot.i10Index, label: { zh: "i10-index", en: "i10-index" } }
  ];
  const maximum = Math.max(...scholarSnapshot.citationsByYear.map(({ count }) => count));

  return (
    <section className={cn("rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-7", compact && "mt-6")}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Google Scholar</p>
          <h2 className="mt-1 text-xl font-semibold text-ink">
            <LocalizedText text={{ zh: "学术影响力", en: "Research impact" }} />
          </h2>
        </div>
        <a
          href={scholarSnapshot.profileUrl}
          target="_blank"
          rel="noreferrer"
          className="academic-link inline-flex items-center gap-1.5 text-sm"
        >
          <LocalizedText text={{ zh: "查看 Scholar 主页", en: "View Scholar profile" }} />
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
      <div className={cn("mt-6 grid gap-7", !compact && "md:grid-cols-[1.15fr_1fr] md:items-end")}>
        <dl className="grid grid-cols-3 gap-3">
          {metrics.map(({ value, label }) => (
            <div key={label.en}>
              <dt className="text-xs text-slate-600 sm:text-sm"><LocalizedText text={label} /></dt>
              <dd className="mt-1 text-3xl font-semibold tabular-nums tracking-tight text-ink sm:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
        {!compact ? (
          <figure>
            <figcaption className="mb-3 text-xs text-slate-600">
              <LocalizedText text={{ zh: "年度被引次数", en: "Citations by year" }} />
            </figcaption>
            <div className="flex items-end gap-4 border-b border-slate-200 px-2">
              {scholarSnapshot.citationsByYear.map(({ year, count }) => (
                <div key={year} className="flex flex-1 flex-col items-center justify-end">
                  <span className="mb-1 text-xs font-medium tabular-nums text-slate-600">{count}</span>
                  <div
                    className="w-full max-w-12 rounded-t bg-slate-600"
                    style={{ height: `${(count / maximum) * 90}px` }}
                    aria-hidden="true"
                  />
                  <span className="mt-2 pb-2 text-xs tabular-nums text-slate-500">{year}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-slate-500">
              <LocalizedText text={{ zh: "按 Scholar 显示年份；2026 年为截至统计日的记录。", en: "Years shown by Scholar; 2026 is a partial year." }} />
            </p>
          </figure>
        ) : null}
      </div>
      <p className="mt-5 border-t border-slate-200 pt-3 text-xs leading-5 text-slate-500">
        <LocalizedText text={{ zh: "来源：Google Scholar · 数据截至 ", en: "Source: Google Scholar · As of " }} />
        <time dateTime={scholarSnapshot.checkedAt}>{scholarSnapshot.checkedAt}</time>
        <LocalizedText text={{ zh: "，引用统计随收录持续更新。", en: ". Citation counts change as records are indexed." }} />
      </p>
    </section>
  );
}
