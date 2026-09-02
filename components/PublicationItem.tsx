import Image from "next/image";
import { ExternalLink } from "lucide-react";

import type { Publication } from "@/data/types";
import { LocalizedText } from "@/components/LocalizedText";
import { Tag } from "@/components/Tag";
import { homeCopy } from "@/data/home-copy";
import { cn } from "@/lib/cn";

const linkLabels: Array<keyof Publication["links"]> = ["pdf", "doi", "code", "bibtex"];

export function PublicationItem({ publication }: { publication: Publication }) {
  return (
    <article
      className={cn(
        "grid gap-3 border-b border-slate-200 py-5",
        publication.abstractImage ? "md:grid-cols-[72px_170px_1fr]" : "md:grid-cols-[72px_1fr]"
      )}
    >
      <div className="text-sm">
        <p className="font-semibold text-slate-700">{publication.year}</p>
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
        <p className="mt-1.5 text-sm leading-6 text-slate-600">{publication.authors}</p>
        <p className="mt-1 text-sm text-slate-700">
          <span className="font-medium">{publication.venue}</span>
          <span className="text-slate-500"> · {publication.status}</span>
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {publication.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-3 text-xs">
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
