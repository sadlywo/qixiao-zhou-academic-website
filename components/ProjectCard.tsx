import { Calendar, FlaskConical } from "lucide-react";

import { LocalizedText } from "@/components/LocalizedText";
import { Tag } from "@/components/Tag";
import { homeCopy } from "@/data/home-copy";
import type { Project } from "@/data/types";
import { cn } from "@/lib/cn";

export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <article className="border-b border-slate-200 py-5">
      <div className="flex items-start gap-3">
        <span className="mt-1 rounded-sm bg-slate-50 p-2 text-slate-600 ring-1 ring-inset ring-slate-200">
          <FlaskConical aria-hidden="true" size={18} />
        </span>
        <div>
          <h2 className={cn("font-semibold leading-7 text-ink", compact ? "text-[16px]" : "text-lg")}>
            <LocalizedText text={project.title} />
          </h2>
          <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">
            <Calendar aria-hidden="true" size={15} />
            {project.period}
          </p>
        </div>
      </div>
      <dl className="mt-3 grid gap-2 text-sm">
        <div>
          <dt className="font-semibold text-slate-700">
            <LocalizedText text={homeCopy.labels.role} />
          </dt>
          <dd className="mt-0.5 text-slate-600">
            <LocalizedText text={project.role} />
          </dd>
        </div>
        {!compact ? (
          <div>
            <dt className="font-semibold text-slate-700">
              <LocalizedText text={homeCopy.labels.funding} />
            </dt>
            <dd className="mt-0.5 text-slate-600">
              <LocalizedText text={project.source} />
            </dd>
          </div>
        ) : null}
      </dl>
      {!compact ? (
        <p className="mt-3 text-sm leading-7 text-slate-600">
          <LocalizedText text={project.description} />
        </p>
      ) : null}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.keywords.map((keyword) => (
          <Tag key={keyword.en}>
            <LocalizedText text={keyword} />
          </Tag>
        ))}
      </div>
    </article>
  );
}
