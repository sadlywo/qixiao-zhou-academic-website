import { LocalizedText } from "@/components/LocalizedText";
import { Tag } from "@/components/Tag";
import type { Patent } from "@/data/types";

export function PatentItem({ patent, compact = false }: { patent: Patent; compact?: boolean }) {
  return (
    <article className="grid gap-3 border-b border-slate-200 py-5 md:grid-cols-[118px_1fr]">
      <div className="text-sm text-slate-500">
        <p className="font-semibold text-slate-700">{patent.year}</p>
        <p className="mt-1 break-all text-xs">{patent.publicationNumber}</p>
        <p className="mt-1 text-xs">{patent.date}</p>
      </div>
      <div>
        <h3 className="text-[16px] font-semibold leading-7 text-ink">
          <LocalizedText text={patent.title} />
        </h3>
        <p className="mt-1.5 text-sm leading-6 text-slate-600">
          <LocalizedText text={patent.inventors} />
        </p>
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
    </article>
  );
}
