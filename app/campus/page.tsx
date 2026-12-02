import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { EvidenceFigure } from "@/components/EvidenceFigure";
import { LocalizedText } from "@/components/LocalizedText";
import { PageHeader } from "@/components/PageHeader";
import { SportsPhotoGallery } from "@/components/SportsPhotoGallery";
import { withBasePath } from "@/lib/paths";
import { SectionHeading } from "@/components/SectionHeading";
import { portfolioEvidence } from "@/data/portfolio-evidence";
import { campusPhotos, sportsHonors, sportsCertificates, basketballPhotos, studentRoles, undergraduateService, teachingExperience } from "@/data/campus";

export const metadata: Metadata = {
  title: "体育与学生工作",
  description: "周琦骁的篮球、校运会接力、研究生党支部与学生社团工作经历及荣誉。"
};

export default function CampusPage() {
  return (
    <main>
      <Container className="pb-24 pt-14">
        <PageHeader
          eyebrow={{ zh: "校园经历", en: "Beyond Research" }}
          title={{ zh: "体育与学生工作", en: "Sport & Student Leadership" }}
          description={{ zh: "科研训练之外，长期参与篮球、田径与学生组织工作。从团队协作到组织服务，在不同场景中积累经验。", en: "Alongside research, I take part in basketball, athletics and student organizations, developing teamwork and organizational experience on and off the court." }}
        />
        <div className="mb-12 flex flex-wrap gap-5 text-sm">
          <a className="academic-link" href="#sports"><LocalizedText text={{ zh: "体育与团队", en: "Sport & teamwork" }} /></a>
          <a className="academic-link" href="#leadership"><LocalizedText text={{ zh: "学生工作", en: "Student leadership" }} /></a>
          <a className="academic-link" href="#service"><LocalizedText text={{ zh: "志愿服务与教学", en: "Volunteering & teaching" }} /></a>
          <a className="academic-link" href="#recognition"><LocalizedText text={{ zh: "荣誉证书", en: "Recognition" }} /></a>
        </div>
        <section id="sports" aria-labelledby="sports-heading">
          <SectionHeading id="sports-heading" title={{ zh: "篮球与体育活动", en: "Basketball & Sport" }} description={{ zh: "参与校级、市级及省级篮球赛事，并担任校运会接力项目学生负责人。", en: "Competing in university, city and provincial basketball tournaments and coordinating a university relay team." }} />
          <div className="mt-6"><SportsPhotoGallery images={basketballPhotos} /></div>
          <div id="relay" className="mt-7 grid items-center gap-5 rounded-md border border-slate-200 p-4 sm:grid-cols-[1fr_220px]">
            <div>
              <h3 className="text-base font-semibold text-slate-800"><LocalizedText text={{ zh: "校运会 10×50 米接力", en: "University 10×50 m Relay" }} /></h3>
              <p className="mt-2 text-sm leading-7 text-slate-600"><LocalizedText text={{ zh: "曾获团体冠军，并于 2023 年担任海洋学院该项目学生负责人。", en: "Team champion in the 10×50 m relay; student coordinator for Ocean College’s entry at the 2023 university sports meet." }} /></p>
              <a href={withBasePath(portfolioEvidence["relay-coordinator-roster"].src)} target="_blank" rel="noreferrer" className="academic-link mt-2 inline-block text-xs"><LocalizedText text={{ zh: "项目负责人证明", en: "Coordinator appointment record" }} /></a>
            </div>
            <div className="grid max-w-[240px] grid-cols-2 gap-2">
              <EvidenceFigure image={campusPhotos.relay} photograph showCaption={false} showZoomLabel={false} />
              <EvidenceFigure image={campusPhotos.medals} photograph showCaption={false} showZoomLabel={false} />
            </div>
          </div>
          <h3 className="mb-3 mt-9 text-base font-semibold text-slate-800"><LocalizedText text={{ zh: "赛事与成绩", en: "Competitions & Results" }} /></h3>
          <ul className="grid gap-x-8 border-t border-slate-200 sm:grid-cols-2">
            {sportsHonors.map((honor) => (
              <li key={honor.event.en} className="grid grid-cols-[60px_1fr] items-baseline gap-3 border-b border-slate-200 py-3 text-sm">
                <span className="font-semibold text-teal-800"><LocalizedText text={honor.result} /></span>
                <span className="leading-6 text-slate-700"><LocalizedText text={honor.event} /></span>
              </li>
            ))}
          </ul>
          <div className="mt-8" id="sports-certificates">
            <h3 className="mb-5 text-base font-semibold text-slate-800"><LocalizedText text={{ zh: "体育竞赛证书", en: "Sport Certificates" }} /></h3>
            <div className="grid items-start gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {sportsCertificates.map((image) => <EvidenceFigure key={image.src} image={image} natural />)}
            </div>
          </div>
        </section>
        <section id="leadership" className="mt-16" aria-labelledby="leadership-heading">
          <SectionHeading id="leadership-heading" title={{ zh: "学生工作", en: "Student Leadership" }} description={{ zh: "参与支部建设、社团管理与集体活动，在具体事务中承担责任。", en: "Taking responsibility for branch activities, club organization and team participation." }} />
          <div className="mt-6 grid items-start gap-7 md:grid-cols-[1.3fr_1fr]">
            <ol className="space-y-7">
              {studentRoles.map((role) => (
                <li key={role.title.en} className="border-l-2 border-teal-700/30 pl-5">
                  <p className="text-xs font-medium text-teal-700"><LocalizedText text={role.period} /></p>
                  <h3 className="mt-1 text-base font-semibold text-slate-800"><LocalizedText text={role.title} /></h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600"><LocalizedText text={role.detail} /></p>
                </li>
              ))}
            </ol>
            <EvidenceFigure image={campusPhotos.service} photograph />
          </div>
          <div id="leadership-documents" className="mt-8 grid items-start gap-6 sm:grid-cols-2">
            <EvidenceFigure image={portfolioEvidence["club-leader-qualification"]} natural />
            <EvidenceFigure image={portfolioEvidence["leadership-appointment"]} natural />
          </div>
        </section>
        <section id="service" className="mt-16" aria-labelledby="service-heading">
          <SectionHeading id="service-heading" title={{ zh: "志愿服务、社会实践与教学", en: "Volunteering, Social Practice & Teaching" }} />
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[...undergraduateService, ...teachingExperience].map((role) => <article key={role.title.en} className="rounded-md border border-slate-200 bg-slate-50/50 p-5">
              <p className="text-xs font-medium text-teal-700"><LocalizedText text={role.period} /></p>
              <h3 className="mt-2 text-base font-semibold leading-7 text-slate-800"><LocalizedText text={role.title} /></h3>
              <p className="mt-3 text-sm leading-7 text-slate-600"><LocalizedText text={role.detail} /></p>
            </article>)}
          </div>
        </section>
        <section id="recognition" className="mt-16" aria-labelledby="campus-recognition-heading">
          <SectionHeading id="campus-recognition-heading" title={{ zh: "学生工作荣誉", en: "Leadership Recognition" }} />
          <div className="mt-6 grid items-center gap-8 sm:grid-cols-[280px_1fr]">
            <EvidenceFigure image={campusPhotos.leadershipAward} document />
            <div>
              <p className="text-xs font-medium text-teal-700">2022–2023</p>
              <h3 className="mt-2 text-xl font-semibold text-slate-800"><LocalizedText text={{ zh: "浙江大学优秀研究生干部", en: "Outstanding Graduate Student Leader" }} /></h3>
              <p className="mt-3 text-sm leading-7 text-slate-600"><LocalizedText text={{ zh: "同学年获评五好研究生、优秀研究生及海洋学院优秀团干；2023—2024 学年获评浙江大学优秀团员。", en: "Also recognized as a Five-Good Graduate Student, Outstanding Graduate Student and Outstanding Youth League Cadre at Ocean College in the same academic year, and an Outstanding Youth League Member in 2023–2024." }} /></p>
            </div>
          </div>
        </section>
      </Container>
    </main>
  );
}
