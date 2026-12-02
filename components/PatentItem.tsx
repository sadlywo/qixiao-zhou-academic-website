import { LocalizedText } from "@/components/LocalizedText";
import { EvidenceFigure } from "@/components/EvidenceFigure";
import { Tag } from "@/components/Tag";
import { patentFigures } from "@/data/research-media";
import { patentInventory } from "@/data/patent-inventory";
import { PatentInventors } from "@/components/PatentInventors";
import type { Patent } from "@/data/types";

export function PatentItem({ patent, compact = false }: { patent: Patent; compact?: boolean }) {
  const record = patentInventory.find((item) => item.publicationNumber === patent.publicationNumber || item.grantNumber === patent.publicationNumber);
  const figures = patentFigures[patent.id] ?? [];
  return (
    <article id={patent.id} className="border-b border-slate-200 py-7">
      <div>
        <h3 className="text-[16px] font-semibold leading-7 text-ink">
          <LocalizedText text={patent.title} />
        </h3>
        {record ? <PatentInventors names={record.inventors} /> : null}
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
          <a href={record?.sourceUrl ?? `https://patents.google.com/patent/${patent.publicationNumber}/zh`} target="_blank" rel="noreferrer" className="academic-link">{patent.publicationNumber}</a>
          <span><LocalizedText text={patent.statusKey === "granted" ? { zh: "授权公告日：", en: "Granted: " } : { zh: "公开日：", en: "Published: " }} />{patent.date}</span>
        </p>
        {!compact && record?.statusNote ? <p className="mt-2 text-xs leading-6 text-slate-500"><LocalizedText text={record.statusNote} /></p> : null}
        {!compact ? (
          <p className="mt-3 text-sm leading-7 text-slate-600">
            <LocalizedText text={patent.summary} />
          </p>
        ) : null}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <Tag>
            <LocalizedText text={patent.status} />
          </Tag>
          {patent.keywords.map((keyword) => (
            <Tag key={keyword.en}>
              <LocalizedText text={keyword} />
            </Tag>
          ))}
        </div>
      </div>
      {figures.length > 0 ? (
        <div data-patent-figures className={`mt-5 grid items-start gap-x-5 gap-y-6 ${figures.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
          {figures.map((image) => <EvidenceFigure key={image.src} image={image} />)}
        </div>
      ) : null}
    </article>
  );
}
