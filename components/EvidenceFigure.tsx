import Image from "next/image";
import { Expand } from "lucide-react";

import { LocalizedText } from "@/components/LocalizedText";
import type { LocalizedString } from "@/data/types";
import { withBasePath } from "@/lib/paths";

export type EvidenceImage = {
  src: string;
  alt: LocalizedString;
  caption: LocalizedString;
  width?: number;
  height?: number;
};

export function EvidenceFigure({ image, photograph = false, document = false, natural = false, showCaption = true, showZoomLabel = true }: { image: EvidenceImage; photograph?: boolean; document?: boolean; natural?: boolean; showCaption?: boolean; showZoomLabel?: boolean }) {
  return (
    <figure className="min-w-0">
      <a
        href={withBasePath(image.src)}
        target="_blank"
        rel="noreferrer"
        className="group relative block overflow-hidden rounded-md border border-slate-200 bg-white"
      >
        <Image
          src={withBasePath(image.src)}
          alt={`${image.alt.zh} / ${image.alt.en}`}
          width={image.width ?? 1000}
          height={image.height ?? 750}
          className={`${natural ? "h-auto" : document ? "aspect-[4/3] sm:aspect-[3/4] max-h-80" : photograph ? "aspect-[3/2]" : "aspect-[4/3]"} w-full object-contain ${photograph ? "bg-slate-50" : "p-3"}`}
        />
        {showZoomLabel ? <span className="flex items-center justify-end gap-1 border-t border-slate-100 bg-slate-50 px-3 py-2 text-[11px] text-slate-600 group-hover:text-teal-800">
          <Expand size={12} aria-hidden="true" />
          <LocalizedText text={{ zh: "查看大图", en: "View image" }} />
        </span> : null}
      </a>
      {showCaption ? <figcaption className="mt-2 text-xs leading-5 text-slate-500">
        <LocalizedText text={image.caption} />
      </figcaption> : null}
    </figure>
  );
}
