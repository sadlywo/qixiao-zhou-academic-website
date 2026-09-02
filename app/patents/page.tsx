import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { LocalizedText } from "@/components/LocalizedText";
import { PageHeader } from "@/components/PageHeader";
import { PatentItem } from "@/components/PatentItem";
import { SectionHeading } from "@/components/SectionHeading";
import { SoftwareCopyrightItem } from "@/components/SoftwareCopyrightItem";
import { homeCopy } from "@/data/home-copy";
import { patentSummary, patents, softwareCopyrights } from "@/data/patents";

export const metadata: Metadata = {
  title: "专利",
  description: "周琦骁在惯性感知、地层形变预测与海洋监测方向的代表性发明专利。"
};

export default function PatentsPage() {
  const copy = homeCopy.pages.patents;
  const metrics = [
    { value: patentSummary.granted, label: copy.metrics.granted },
    { value: patentSummary.published, label: copy.metrics.published },
    { value: patentSummary.representative, label: copy.metrics.representative }
  ];

  return (
    <main>
      <Container className="pb-24 pt-14">
        <PageHeader eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

        <dl className="grid border-y border-slate-200 bg-slate-50 sm:grid-cols-3">
          {metrics.map((metric) => (
            <div
              key={metric.label.en}
              className="border-b border-slate-200 px-4 py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
            >
              <dd className="text-2xl font-semibold leading-none text-ink">{metric.value}</dd>
              <dt className="mt-2 text-xs leading-5 text-slate-600">
                <LocalizedText text={metric.label} />
              </dt>
            </div>
          ))}
        </dl>

        <div className="mt-6">
          {patents.map((patent) => (
            <PatentItem key={patent.id} patent={patent} />
          ))}
        </div>

        <section className="mt-16" aria-labelledby="software-copyrights-heading">
          <SectionHeading
            id="software-copyrights-heading"
            eyebrow={copy.softwareCopyrights.eyebrow}
            title={copy.softwareCopyrights.title}
            description={copy.softwareCopyrights.description}
          />
          <div className="mt-4">
            {softwareCopyrights.map((item, index) => (
              <SoftwareCopyrightItem key={item.id} item={item} index={index} />
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}
