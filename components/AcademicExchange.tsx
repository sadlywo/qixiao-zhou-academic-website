import { EvidenceFigure } from "@/components/EvidenceFigure";
import { LocalizedText } from "@/components/LocalizedText";
import { SectionHeading } from "@/components/SectionHeading";
import { portfolioEvidence } from "@/data/portfolio-evidence";
import { withBasePath } from "@/lib/paths";

export function AcademicExchange() {
  return <section id="academic-exchange" className="mt-16" aria-labelledby="academic-exchange-heading">
    <SectionHeading id="academic-exchange-heading" title={{ zh: "学术交流", en: "Academic Exchange" }} />
    <article id="singularity-mengxi-2026" className="my-7">
      <div className="border-l-2 border-teal-700/40 pl-5">
        <p className="text-xs font-medium text-teal-700"><LocalizedText text={{ zh: "2026.10.22—26 · 浙江杭州", en: "22–26 October 2026 · Hangzhou, China" }} /></p>
        <h3 className="mt-2 text-lg font-semibold text-slate-800"><LocalizedText text={{ zh: "奇点科学会议（梦溪）", en: "Singularity Science Conference (Mengxi)" }} /></h3>
        <p className="mt-3 text-sm leading-7 text-slate-600"><LocalizedText text={{
          zh: "参加以“具身智能：AI 进入物理世界的科学奇点”为主题的奇点科学会议（梦溪），参与第三组“群体智能与具身协作”专题交流。结合 MEMS 阵列监测与数据恢复研究，展示“感知不可靠时，机器人如何可靠行动与协作”的问题卡与海报，讨论不完整感知下的主动观测、可信协作及闭环任务评测。",
          en: "Attended the Singularity Science Conference (Mengxi), themed “Embodied Intelligence: The Scientific Singularity of AI Entering the Physical World,” and joined Group 3 on swarm intelligence and embodied collaboration. Drawing on MEMS-array monitoring and data recovery, presented a question card and poster on reliable robot action and collaboration under unreliable perception, discussing active observation, trustworthy collaboration, and closed-loop task evaluation."
        }} /></p>
      </div>
      <div className="mt-6 grid items-start gap-6 sm:grid-cols-2">
        <EvidenceFigure image={portfolioEvidence["singularity-mengxi-speaking"]} photograph />
        <EvidenceFigure image={portfolioEvidence["singularity-mengxi-presentation"]} photograph />
      </div>
      <details className="mt-5 rounded-md border border-slate-200 bg-slate-50/50 p-4 sm:p-5">
        <summary className="cursor-pointer text-sm font-medium text-slate-700"><LocalizedText text={{ zh: "查看交流海报：感知不可靠时，机器人如何可靠行动与协作", en: "View poster: Reliable robot action and collaboration under unreliable perception" }} /></summary>
        <div className="mt-5"><EvidenceFigure image={portfolioEvidence["singularity-mengxi-poster"]} natural /></div>
        <a href={withBasePath("/documents/singularity-mengxi-2026-poster.pdf")} target="_blank" rel="noreferrer" className="academic-link mt-4 inline-block text-sm"><LocalizedText text={{ zh: "打开海报 PDF", en: "Open poster PDF" }} /></a>
      </details>
    </article>
    <article className="my-7 grid items-center gap-6 sm:grid-cols-[1fr_320px]">
      <div className="border-l-2 border-teal-700/40 pl-5">
        <p className="text-xs font-medium text-teal-700">2026 · CCRS</p>
        <h3 className="mt-2 text-lg font-semibold text-slate-800"><LocalizedText text={{ zh: "第七届中国机器人学术年会", en: "7th Annual Conference of China Robotics Society" }} /></h3>
        <p className="mt-3 text-sm leading-7 text-slate-600"><LocalizedText text={{ zh: "参加 CCRS 2026 中国机器人学术年会。", en: "Participated in CCRS 2026, the Annual Conference of China Robotics Society." }} /></p>
      </div>
      <EvidenceFigure image={portfolioEvidence["ccrs-2026"]} photograph showCaption={false} />
    </article>
    <div className="my-6 border-l-2 border-teal-700/40 pl-5">
      <p className="text-xs font-medium text-teal-700"><LocalizedText text={{ zh: "2023.07.09—14 · 新加坡", en: "9–14 July 2023 · Singapore" }} /></p>
      <h3 className="mt-2 text-lg font-semibold text-slate-800"><LocalizedText text={{ zh: "第十届国际天然气水合物大会（ICGH10）", en: "10th International Conference on Gas Hydrates (ICGH10)" }} /></h3>
      <p className="mt-3 text-sm leading-7 text-slate-600"><LocalizedText text={{ zh: "参加新加坡 ICGH10 国际会议并作学术报告，与参会研究人员交流海洋工程与水合物相关研究。", en: "Attended ICGH10 in Singapore and delivered a research presentation, exchanging ideas with participants on marine engineering and gas hydrate research." }} /></p>
    </div>
    <div className="grid items-start gap-6 sm:grid-cols-2">
      <EvidenceFigure image={portfolioEvidence["icgh10-group"]} photograph />
      <EvidenceFigure image={portfolioEvidence["icgh10-presentation"]} photograph />
    </div>
  </section>;
}
