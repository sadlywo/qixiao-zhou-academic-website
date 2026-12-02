import type { Metadata } from "next";

import { AwardGallery } from "@/components/AwardGallery";
import { awardEvidence } from "@/data/award-evidence";
import { SectionHeading } from "@/components/SectionHeading";
import { AwardList } from "@/components/AwardList";
import { Container } from "@/components/Container";
import { EvidenceFigure } from "@/components/EvidenceFigure";
import { PageHeader } from "@/components/PageHeader";
import { portfolioEvidence } from "@/data/portfolio-evidence";
import { awards } from "@/data/awards";
import { homeCopy } from "@/data/home-copy";
import { LocalizedText } from "@/components/LocalizedText";
import Link from "next/link";

export const metadata: Metadata = {
  title: "奖项",
  description: "周琦骁的荣誉奖励、奖学金与竞赛经历。"
};

export default function AwardsPage() {
  return (
    <main>
      <Container className="pb-24 pt-14">
        <PageHeader
          eyebrow={homeCopy.pages.awards.eyebrow}
          title={homeCopy.pages.awards.title}
          description={homeCopy.pages.awards.description}
        />
        <section id="marine-vehicle-contest" className="mb-12 grid items-center gap-6 sm:grid-cols-[1.2fr_1fr]" aria-labelledby="marine-vehicle-contest-heading">
          <EvidenceFigure image={portfolioEvidence["marine-vehicle-contest-2026"]} photograph natural showCaption={false} />
          <div>
            <p className="text-xs font-medium text-teal-700">2026 · CMVC</p>
            <h2 id="marine-vehicle-contest-heading" className="mt-2 text-lg font-semibold leading-8 text-slate-800"><LocalizedText text={{ zh: "第十五届全国海洋航行器设计与制作大赛", en: "15th China Marine Vehicle Design and Construction Contest" }} /></h2>
            <p className="mt-3 text-sm leading-7 text-slate-600"><LocalizedText text={{ zh: "与团队参加海航赛，获得 C1 智能航行、C2 模拟对岸火力支援两项一等奖。", en: "Competed with the team and earned two first prizes: C1 intelligent navigation and C2 shore fire-support simulation." }} /></p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <a className="academic-link" href="#award-marine-vehicle-c1"><LocalizedText text={{ zh: "C1 一等奖证书", en: "C1 first-prize certificate" }} /></a>
              <a className="academic-link" href="#award-marine-vehicle-c2"><LocalizedText text={{ zh: "C2 一等奖证书", en: "C2 first-prize certificate" }} /></a>
            </div>
          </div>
        </section>
        <AwardGallery />
        <section className="mt-16" aria-labelledby="other-awards-heading">
          <SectionHeading id="other-awards-heading" title={{ zh: "更多荣誉与经历", en: "Further Honors & Experiences" }} />
          <div className="mt-5"><AwardList awards={awards.filter((award) => !awardEvidence.some((item) => item.awardId === award.id))} /></div>
        </section>
        <section className="mt-12 border-t border-slate-200 pt-8">
          <div>
            <h2 className="text-xl font-semibold"><LocalizedText text={{ zh: "学生工作与体育荣誉", en: "Leadership & sporting honors" }} /></h2>
            <p className="mt-3 text-sm leading-7 text-slate-600"><LocalizedText text={{ zh: "优秀研究生干部、校运会接力团体冠军，以及篮球赛事中的团队成绩。", en: "Outstanding Graduate Student Leader, a university relay championship and basketball team achievements." }} /></p>
            <Link href="/campus" className="academic-link mt-4 inline-block text-sm"><LocalizedText text={{ zh: "查看经历与照片", en: "Explore experiences and photographs" }} /></Link>
          </div>
        </section>
      </Container>
    </main>
  );
}
