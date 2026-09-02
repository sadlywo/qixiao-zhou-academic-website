import { LocalizedText } from "@/components/LocalizedText";
import { Tag } from "@/components/Tag";
import type { SoftwareCopyright } from "@/data/types";

export function SoftwareCopyrightItem({
  item,
  index
}: {
  item: SoftwareCopyright;
  index: number;
}) {
  return (
    <article className="grid gap-3 border-b border-slate-200 py-5 md:grid-cols-[118px_1fr]">
      <p className="text-sm font-semibold text-slate-500">{String(index + 1).padStart(2, "0")}</p>
      <div>
        <h3 className="text-[16px] font-semibold leading-7 text-ink">
          <LocalizedText text={item.title} />
        </h3>
        <p className="mt-1.5 text-sm leading-6 text-slate-600">
          <LocalizedText text={item.authors} />
        </p>
        <div className="mt-3">
          <Tag>
            <LocalizedText text={item.status} />
          </Tag>
        </div>
      </div>
    </article>
  );
}
