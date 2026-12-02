import { ArrowDown, ArrowRight } from "lucide-react";

import { LocalizedText } from "@/components/LocalizedText";
import { projectVisuals } from "@/data/project-visuals";

export function ProjectSchematic({ projectId }: { projectId: string }) {
  const visual = projectVisuals[projectId];
  if (!visual) return null;

  return (
    <figure className="mt-5 rounded-md border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
      <p className="mb-4 text-[10px] font-semibold tracking-[0.16em] text-slate-500">
        <LocalizedText text={{ zh: "项目技术路线示意", en: "PROJECT WORKFLOW" }} />
      </p>
      <ol className="grid gap-3 sm:grid-cols-3">
        {visual.stages.map((stage, index) => (
          <li key={stage.en} className="relative">
            <div className="flex h-full min-h-20 items-center gap-3 rounded border border-slate-200 bg-white px-3 py-4 sm:mr-3">
              <span className="text-xl font-light text-teal-700/60">{String(index + 1).padStart(2, "0")}</span>
              <span className="text-sm font-medium leading-6 text-slate-700"><LocalizedText text={stage} /></span>
            </div>
            {index < 2 ? <>
              <ArrowRight className="absolute -right-2 top-8 hidden text-slate-400 sm:block" size={16} aria-hidden="true" />
              <ArrowDown className="absolute -bottom-3 left-1/2 text-slate-400 sm:hidden" size={14} aria-hidden="true" />
            </> : null}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-xs leading-6 text-slate-500"><LocalizedText text={visual.caption} /></figcaption>
    </figure>
  );
}
