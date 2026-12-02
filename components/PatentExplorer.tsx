"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, RotateCcw, Search } from "lucide-react";

import { LocalizedText } from "@/components/LocalizedText";
import { useLocale } from "@/components/useLocale";
import { PatentInventors } from "@/components/PatentInventors";
import { patentCertificates } from "@/data/patent-certificates";
import {
  filterPatentInventory,
  patentInventoryStatusLabels,
  patentInventorySummary,
  type PatentInventoryStatus
} from "@/data/patent-inventory";

export function PatentExplorer() {
  const locale = useLocale();
  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState<PatentInventoryStatus | "all">("all");
  const records = useMemo(() => filterPatentInventory(keyword, status), [keyword, status]);
  const isChinese = locale === "zh";

  return (
    <div>
      <p className="mb-5 text-sm leading-7 text-slate-600">
        <LocalizedText
          text={{
            zh: `截至 ${patentInventorySummary.asOf}，按申请号去重收录 ${patentInventorySummary.total} 项：${patentInventorySummary.granted} 项已授权、${patentInventorySummary.published} 项申请公开、${patentInventorySummary.unknown} 项授权信息待核及 ${patentInventorySummary.rejected} 项已驳回。`,
            en: `As of ${patentInventorySummary.asOf}: ${patentInventorySummary.total} distinct applications, including ${patentInventorySummary.granted} verified grants, ${patentInventorySummary.published} published applications, ${patentInventorySummary.unknown} records with grant details to verify, and ${patentInventorySummary.rejected} rejected application.`
          }}
        />
      </p>

      <div className="grid gap-4 border-y border-slate-200 bg-slate-50 p-4 sm:grid-cols-[1fr_190px_auto] sm:items-end">
        <label className="block text-sm font-medium text-ink" htmlFor="patent-search">
          <LocalizedText text={{ zh: "搜索专利", en: "Search patents" }} />
          <span className="mt-2 flex items-center gap-2 rounded-sm border border-slate-300 bg-white px-3 py-2 focus-within:border-slate-500">
            <Search size={17} aria-hidden="true" className="shrink-0 text-slate-400" />
            <input
              id="patent-search"
              type="search"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder={isChinese ? "标题、申请号、公开号或发明人" : "Title, patent number, or inventor"}
              className="min-w-0 w-full bg-transparent text-sm font-normal outline-none placeholder:text-slate-400"
            />
          </span>
        </label>

        <label className="block text-sm font-medium text-ink" htmlFor="patent-status">
          <LocalizedText text={{ zh: "状态", en: "Status" }} />
          <select
            id="patent-status"
            value={status}
            onChange={(event) => setStatus(event.target.value as PatentInventoryStatus | "all")}
            className="mt-2 w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-sm font-normal focus:border-slate-500"
          >
            <option value="all">{isChinese ? "全部状态" : "All statuses"}</option>
            {(Object.keys(patentInventoryStatusLabels) as PatentInventoryStatus[]).map((key) => (
              <option key={key} value={key}>{patentInventoryStatusLabels[key][locale]}</option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={() => { setKeyword(""); setStatus("all"); }}
          className="inline-flex items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-3 py-2 text-sm text-slate-600 transition hover:border-slate-500 hover:text-ink"
        >
          <RotateCcw size={15} aria-hidden="true" />
          <LocalizedText text={{ zh: "重置", en: "Reset" }} />
        </button>
      </div>

      <div className="mt-5 flex flex-wrap justify-between gap-2 text-xs text-slate-500">
        <p role="status" aria-live="polite">
          {isChinese ? `${records.length} 项专利记录` : `${records.length} patent records`}
        </p>
        <p><LocalizedText text={{ zh: "按申请日期倒序", en: "Most recent applications first" }} /></p>
      </div>

      {records.length === 0 ? (
        <p className="py-10 text-center text-sm text-slate-500">
          <LocalizedText text={{ zh: "没有匹配的专利，请调整关键词或状态。", en: "No matching patents. Try another keyword or status." }} />
        </p>
      ) : (
        <ol className="mt-1">
          {records.map((record) => (
            <li key={record.applicationNumber} className="grid gap-3 border-b border-slate-200 py-5 md:grid-cols-[148px_1fr]">
              <div className="text-xs leading-6 text-slate-500">
                <p className="font-semibold text-slate-700">{record.grantNumber ?? record.publicationNumber}</p>
                <span className={`mt-1 inline-block rounded-sm px-2 py-0.5 text-xs ${record.statusKey === "granted" ? "bg-emerald-50 text-emerald-800" : record.statusKey === "rejected" ? "bg-slate-100 text-slate-600" : "bg-amber-50 text-amber-800"}`}>
                  <LocalizedText text={patentInventoryStatusLabels[record.statusKey]} />
                </span>
              </div>
              <div className="min-w-0">
                <a href={record.sourceUrl} target="_blank" rel="noreferrer" className="group inline-flex items-start gap-1 text-[15px] font-semibold leading-7 text-ink hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                  <LocalizedText text={record.title} />
                  <ArrowUpRight size={15} aria-hidden="true" className="mt-1.5 shrink-0 text-slate-400 group-hover:text-accent" />
                </a>
                <p className="mt-1 text-xs leading-6 text-slate-500">
                  {isChinese ? "申请号" : "Application"}: {record.applicationNumber}
                </p>
                <PatentInventors names={record.inventors} />
                {patentCertificates[record.applicationNumber] ? <a className="academic-link mt-2 inline-block text-xs" href={`#grant-${record.applicationNumber.replace(".", "-")}`}><LocalizedText text={{ zh: "查看授权证书", en: "View grant certificate" }} /></a> : null}
                <p className="mt-1 text-xs leading-6 text-slate-500">
                  {isChinese ? "申请" : "Filed"}: {record.filingDate}
                  <span className="mx-2" aria-hidden="true">·</span>
                  {isChinese ? "公开" : "Published"}: {record.publicationDate}
                  {record.grantDate ? <><span className="mx-2" aria-hidden="true">·</span>{isChinese ? "授权" : "Granted"}: {record.grantDate}</> : null}
                </p>
                {record.statusNote ? <p className="mt-2 text-xs leading-6 text-slate-500"><LocalizedText text={record.statusNote} /></p> : null}
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
