import { LocalizedText } from "@/components/LocalizedText";
import { SectionHeading } from "@/components/SectionHeading";
import { Tag } from "@/components/Tag";
import { ipSubmissions, submissionStatusLabels } from "@/data/ip-submissions";

export function ApplicationProgress() {
  const patentCount = ipSubmissions.filter((item) => item.kind === "patent").length;
  const softwareCount = ipSubmissions.filter((item) => item.kind === "software").length;
  const groups = [
    { kind: "patent", title: { zh: "发明专利申请", en: "Invention Patent Applications" } },
    { kind: "software", title: { zh: "软件著作权申请", en: "Software Copyright Applications" } }
  ] as const;

  return <section id="application-progress" className="mt-12" aria-labelledby="application-progress-heading">
    <SectionHeading id="application-progress-heading" title={{ zh: "近期申请进展", en: "Recent Application Progress" }} description={{ zh: `近期记录：${patentCount} 项发明专利申请、${softwareCount} 项软件著作权申请。`, en: `Recent records: ${patentCount} invention patent applications and ${softwareCount} software copyright applications.` }} />
    <div className="mt-6 grid items-start gap-8 lg:grid-cols-2">
      {groups.map((group) => <div key={group.kind} id={`${group.kind}-submissions`}>
        <h3 className="border-b border-slate-200 pb-3 text-base font-semibold text-slate-800"><LocalizedText text={group.title} /></h3>
        <ol className="divide-y divide-slate-200">
          {ipSubmissions.filter((item) => item.kind === group.kind).map((item) => <li key={item.id} id={item.id} className="py-4">
            <div className="mb-2 flex flex-wrap items-center gap-3">
              {item.date ? <time dateTime={item.date} className="text-xs tabular-nums text-slate-500">{item.date.replaceAll("-", ".")}</time> : null}
              <Tag><LocalizedText text={submissionStatusLabels[item.status]} /></Tag>
              {item.ownership === "personal" ? <Tag><LocalizedText text={{ zh: "个人软件著作权", en: "Personal software copyright" }} /></Tag> : null}
            </div>
            <h4 className="text-sm font-medium leading-7 text-slate-700"><LocalizedText text={item.title} /></h4>
          </li>)}
        </ol>
      </div>)}
    </div>
    <p className="mt-4 text-xs leading-6 text-slate-500"><LocalizedText text={{ zh: "申请进展由本人提供，更新于 2026.12.02。", en: "Submission updates supplied by the owner, updated 2 December 2026." }} /></p>
  </section>;
}
