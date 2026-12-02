import type { Metadata } from "next";

import { AwardList } from "@/components/AwardList";
import { Container } from "@/components/Container";
import { LocalizedText } from "@/components/LocalizedText";
import { PageHeader } from "@/components/PageHeader";
import { ResearchInterestGrid } from "@/components/ResearchInterestGrid";
import { Tag } from "@/components/Tag";
import { awards } from "@/data/awards";
import { education, publicationSummary, skillGroups } from "@/data/cv";
import { homeCopy } from "@/data/home-copy";
import { profile } from "@/data/profile";
import { researchInterests } from "@/data/research";
import { studentRoles, undergraduateService, teachingExperience } from "@/data/campus";
import Link from "next/link";

export const metadata: Metadata = {
  title: "简历",
  description: "周琦骁的学术履历摘要。"
};

export default function CvPage() {
  return (
    <main>
      <Container className="pb-24 pt-14">
        <PageHeader
          eyebrow={homeCopy.pages.cv.eyebrow}
          title={homeCopy.pages.cv.title}
          description={homeCopy.pages.cv.description}
        />

        <div className="space-y-10">
          <section aria-labelledby="education-heading">
            <h2 id="education-heading" className="border-b border-slate-200 pb-1 text-[22px] font-semibold text-ink">
              <LocalizedText text={homeCopy.pages.cv.education} />
            </h2>
            <div className="mt-4 space-y-5">
              {education.map((item) => (
                <article key={item.degree.en} className="border-l-2 border-slate-200 pl-5">
                  <p className="text-sm font-semibold text-slate-700">
                    <LocalizedText text={item.period} />
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-ink">
                    <LocalizedText text={item.degree} />
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    <LocalizedText text={item.institution} />
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    <LocalizedText text={item.detail} />
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="interests-heading">
            <h2 id="interests-heading" className="border-b border-slate-200 pb-1 text-[22px] font-semibold text-ink">
              <LocalizedText text={homeCopy.pages.cv.interests} />
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-slate-700">
              <LocalizedText text={homeCopy.hero.tagline} />
            </p>
            <ResearchInterestGrid interests={researchInterests} />
          </section>

          <section aria-labelledby="skills-heading">
            <h2 id="skills-heading" className="border-b border-slate-200 pb-1 text-[22px] font-semibold text-ink">
              <LocalizedText text={homeCopy.pages.cv.skills} />
            </h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <article key={group.title.en} className="border-l-2 border-slate-200 pl-4">
                  <h3 className="text-sm font-semibold text-ink">
                    <LocalizedText text={group.title} />
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <Tag key={item.en}>
                        <LocalizedText text={item} />
                      </Tag>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="summary-heading">
            <h2 id="summary-heading" className="border-b border-slate-200 pb-1 text-[22px] font-semibold text-ink">
              <LocalizedText text={homeCopy.pages.cv.publications} />
            </h2>
            <ul className="mt-4 grid gap-x-8 gap-y-2 text-sm text-slate-700 sm:grid-cols-2">
              {publicationSummary.map((item) => (
                <li key={item.en} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500" aria-hidden="true" />
                  <span><LocalizedText text={item} /></span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="cv-leadership-heading">
            <h2 id="cv-leadership-heading" className="border-b border-slate-200 pb-1 text-[22px] font-semibold text-ink">
              <LocalizedText text={{ zh: "学生工作、志愿服务与教学", en: "Leadership, Volunteering & Teaching" }} />
            </h2>
            <div className="mt-5 space-y-5">
              {[...studentRoles, ...undergraduateService, ...teachingExperience].map((role) => <article key={role.title.en}>
                <p className="mb-1 text-xs text-teal-700"><LocalizedText text={role.period} /></p>
                <h3 className="text-sm font-semibold text-slate-800"><LocalizedText text={role.title} /></h3>
                <p className="mt-1 text-sm leading-7 text-slate-600"><LocalizedText text={role.detail} /></p>
              </article>)}
            </div>
            <Link href="/campus" className="academic-link mt-4 inline-block text-sm"><LocalizedText text={{ zh: "查看体育照片与学生工作荣誉", en: "View sport photographs and leadership recognition" }} /></Link>
          </section>

          <section aria-labelledby="cv-awards-heading">
            <h2 id="cv-awards-heading" className="border-b border-slate-200 pb-1 text-[22px] font-semibold text-ink">
              <LocalizedText text={homeCopy.pages.cv.awards} />
            </h2>
            <div className="mt-3">
              <AwardList awards={awards} />
            </div>
          </section>
        </div>

        <p className="mt-8 border-l-2 border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700">
          <LocalizedText text={homeCopy.pages.cv.contactNote} />{" "}
          <a href={`mailto:${profile.email}`} className="academic-link font-medium">
            {profile.email}
          </a>
        </p>
      </Container>
    </main>
  );
}
