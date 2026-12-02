import Image from "next/image";
import { ExternalLink } from "lucide-react";

import type { LocalizedString, Publication } from "@/data/types";
import { LocalizedText } from "@/components/LocalizedText";
import { Tag } from "@/components/Tag";
import { homeCopy } from "@/data/home-copy";
import { getScholarSearchUrl, lookupByPublicationId, scholarSnapshot } from "@/data/scholar";
import { cn } from "@/lib/cn";

const linkLabels: Array<keyof Publication["links"]> = ["pdf", "doi", "code", "bibtex"];
const statusLabels: Record<string, LocalizedString | undefined> = {
  Accepted: { zh: "已接收（Accepted）", en: "Accepted" },
  "Under review": { zh: "审稿中（Under review）", en: "Under review" }
};

export function PublicationItem({ publication }: { publication: Publication }) {
  const citation = lookupByPublicationId(publication.id);
  const { reviewRound } = publication;
  const statusLabel = reviewRound
    ? {
        zh: `${reviewRound === 1 ? "第一" : reviewRound === 2 ? "第二" : `第 ${reviewRound} `}轮审稿中（Under review）`,
        en: `Under review · Round ${reviewRound}`
      }
    : statusLabels[publication.status];

  return (
    <article
      id={publication.id}
      className={cn(
        "grid gap-3 border-b border-slate-200 py-5",
        publication.abstractImage ? "md:grid-cols-[72px_170px_1fr]" : "md:grid-cols-[72px_1fr]"
      )}
    >
      <div className="text-sm">
        {publication.year !== null ? <p className="font-semibold text-slate-700">{publication.year}</p> : null}
        <p className="mt-0.5 text-[11px] uppercase leading-4 text-slate-500">
          <LocalizedText text={homeCopy.labels.publicationTypes[publication.type]} />
        </p>
      </div>
      {publication.abstractImage ? (
        <figure className="md:pt-1">
          <Image
            src={publication.abstractImage.src}
            alt={publication.abstractImage.alt}
            width={340}
            height={190}
            className="h-auto w-full rounded border border-slate-200 bg-white object-contain"
          />
        </figure>
      ) : null}
      <div>
        <h3 className="text-[16px] font-semibold leading-6 text-ink">{publication.title}</h3>
        {publication.authors ? <p className="mt-1.5 text-sm leading-6 text-slate-600">{publication.authors}</p> : null}
        <p className="mt-1 text-sm text-slate-700">
          <span className="font-medium">{publication.venue}</span>
          <span className="text-slate-500"> · {statusLabel ? <LocalizedText text={statusLabel} /> : publication.status}</span>
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {publication.authorPosition ? <Tag><LocalizedText text={{ zh: publication.authorPosition === 1 ? "第一作者" : publication.authorPosition === 3 ? "第三作者" : `第 ${publication.authorPosition} 作者`, en: publication.authorPosition === 1 ? "First author" : publication.authorPosition === 3 ? "Third author" : `Author ${publication.authorPosition}` }} /></Tag> : null}
          {publication.authorRole ? <Tag><LocalizedText text={publication.authorRole} /></Tag> : null}
          {publication.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-3 text-xs">
          <a
            href={citation?.citingUrl ?? citation?.detailUrl ?? getScholarSearchUrl(publication.title)}
            target="_blank"
            rel="noreferrer"
            title={`Google Scholar · ${scholarSnapshot.checkedAt}`}
            className="academic-link inline-flex items-center gap-1 font-medium"
          >
            {citation?.count != null ? (
              <LocalizedText text={{ zh: `Google Scholar · 被引 ${citation.count} 次`, en: `Google Scholar · Cited by ${citation.count}` }} />
            ) : (
              <LocalizedText text={citation
                ? { zh: "Scholar 未显示引用数", en: "Scholar: citation count not shown" }
                : { zh: "Scholar 主页暂未收录 · 检索论文", en: "Not listed on Scholar profile · Search" }
              } />
            )}
            <ExternalLink aria-hidden="true" size={13} />
          </a>
          {linkLabels.map((key) => {
            const href = publication.links[key];
            const label = key === "bibtex" ? "BibTeX" : key.toUpperCase();
            return href && href !== "#" ? (
              <a key={key} href={href} className="academic-link inline-flex items-center gap-1 font-medium">
                {label}
                <ExternalLink aria-hidden="true" size={13} />
              </a>
            ) : null;
          })}
        </div>
      </div>
    </article>
  );
}
