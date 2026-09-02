import { LocalizedText } from "@/components/LocalizedText";
import type { LocalizedString } from "@/data/types";

type HeadingText = string | LocalizedString;

type SectionHeadingProps = {
  id?: string;
  eyebrow?: HeadingText;
  title: HeadingText;
  description?: HeadingText;
};

function renderText(text: HeadingText) {
  return typeof text === "string" ? text : <LocalizedText text={text} />;
}

export function SectionHeading({ id, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{renderText(eyebrow)}</p>
      ) : null}
      <h2 id={id} className="mt-1 border-b border-slate-200 pb-2 text-[23px] font-semibold text-ink">
        {renderText(title)}
      </h2>
      {description ? <p className="mt-3 max-w-3xl text-[15px] leading-7 text-slate-600">{renderText(description)}</p> : null}
    </div>
  );
}
