import type { ReactNode } from "react";

import { LocalizedText } from "@/components/LocalizedText";
import type { LocalizedString } from "@/data/types";

type HeaderText = string | LocalizedString;

type PageHeaderProps = {
  eyebrow: HeaderText;
  title: HeaderText;
  description: HeaderText;
  action?: ReactNode;
};

function renderText(text: HeaderText) {
  return typeof text === "string" ? text : <LocalizedText text={text} />;
}

export function PageHeader({ eyebrow, title, description, action }: PageHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-5 border-b border-slate-200 pb-7 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{renderText(eyebrow)}</p>
        <h1 className="mt-2 text-3xl font-semibold text-ink sm:text-4xl">{renderText(title)}</h1>
        <p className="mt-4 max-w-3xl text-[15px] leading-7 text-slate-600">{renderText(description)}</p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
