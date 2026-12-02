import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { EvidenceFigure } from "@/components/EvidenceFigure";
import { LocalizedText } from "@/components/LocalizedText";
import { SectionHeading } from "@/components/SectionHeading";
import { campusPhotos } from "@/data/campus";

export function CampusPreview() {
  return (
    <section aria-labelledby="campus-preview-heading">
      <SectionHeading
        id="campus-preview-heading"
        title={{ zh: "体育与学生工作", en: "Sport & Student Leadership" }}
        description={{ zh: "在实验室之外，也在球场、跑道与集体工作中投入热情。", en: "Beyond the laboratory: basketball, relay racing and service to the student community." }}
      />
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <EvidenceFigure image={campusPhotos.basketball} photograph showCaption={false} showZoomLabel={false} />
        <EvidenceFigure image={campusPhotos.medals} photograph showCaption={false} showZoomLabel={false} />
      </div>
      <div className="mt-6 grid gap-5 border-y border-slate-200 py-5 text-sm sm:grid-cols-3">
        {[
          { title: { zh: "球场与跑道", en: "Sport" }, detail: { zh: "篮球赛事多次获奖，校运会接力团体冠军。", en: "Basketball competition honors and a university relay team championship." } },
          { title: { zh: "组织与服务", en: "Leadership" }, detail: { zh: "党支部副书记、浙江大学四星级社团负责人及《海洋调查方法》课程助教。", en: "Party branch deputy secretary, Four-Star Club president and Marine Survey Methods teaching assistant." } },
          { title: { zh: "志愿与社会实践", en: "Volunteering & Practice" }, detail: { zh: "本科五星级志愿者，服务 250h+；校级十佳社会实践项目负责人。", en: "Undergraduate Five-Star Volunteer with 250h+ of service; leader of a University Top Ten Social Practice Project." } }
        ].map((item) => (
          <div key={item.title.en}>
            <h3 className="font-semibold text-slate-800"><LocalizedText text={item.title} /></h3>
            <p className="mt-2 leading-6 text-slate-600"><LocalizedText text={item.detail} /></p>
          </div>
        ))}
      </div>
      <Link href="/campus" className="academic-link mt-5 inline-flex items-center gap-2 text-sm font-medium">
        <LocalizedText text={{ zh: "查看体育与学生工作经历", en: "Explore campus life and leadership" }} /><ArrowRight size={14} aria-hidden="true" />
      </Link>
    </section>
  );
}
