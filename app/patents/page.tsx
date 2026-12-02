import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { ApplicationProgress } from "@/components/ApplicationProgress";
import { LocalizedText } from "@/components/LocalizedText";
import { PageHeader } from "@/components/PageHeader";
import { PatentItem } from "@/components/PatentItem";
import { PatentCertificateGallery } from "@/components/PatentCertificateGallery";
import { PatentExplorer } from "@/components/PatentExplorer";
import { SectionHeading } from "@/components/SectionHeading";
import { SoftwareCopyrightItem } from "@/components/SoftwareCopyrightItem";
import { homeCopy } from "@/data/home-copy";
import { patentSummary, patents, softwareCopyrights } from "@/data/patents";
import { patentInventorySummary } from "@/data/patent-inventory";

export const metadata: Metadata = {
  title: "专利",
  description: "周琦骁的 19 项授权发明专利、28 项已核对专利记录、4 份软件著作权证书，以及近期发明专利和软著申请进展。"
};

export default function PatentsPage() {
  const copy = homeCopy.pages.patents;
  const metrics = [
    { value: patentSummary.granted, label: copy.metrics.granted },
    { value: patentInventorySummary.total, label: { zh: "已核对专利申请（去重）", en: "Verified distinct patent records" } },
    { value: softwareCopyrights.length, label: { zh: "软件著作权", en: "Software copyrights" } }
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

        <nav aria-label="Patent page sections" className="my-7 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <a href="#application-progress" className="academic-link"><LocalizedText text={{ zh: "近期申请进展", en: "Recent applications" }} /></a>
          <a href="#representative-patents" className="academic-link"><LocalizedText text={{ zh: "代表专利与附图", en: "Featured patents & figures" }} /></a>
          <a href="#grant-certificates" className="academic-link"><LocalizedText text={{ zh: "部分授权证书", en: "Selected grant certificates" }} /></a>
          <a href="#patent-inventory" className="academic-link"><LocalizedText text={{ zh: "全部专利清单", en: "Full patent inventory" }} /></a>
          <a href="#software-copyrights-heading" className="academic-link"><LocalizedText text={{ zh: "软著证书", en: "Software certificates" }} /></a>
        </nav>

        <ApplicationProgress />

        <section id="representative-patents" className="mt-10" aria-labelledby="featured-patents-heading">
          <SectionHeading id="featured-patents-heading" title={{ zh: "代表性专利", en: "Representative Patents" }} description={{ zh: "六项代表成果与说明书附图，展示研究问题、技术方法及应用场景。", en: "Six representative inventions with figures illustrating their methods and applications." }} />
          {patents.map((patent) => (
            <PatentItem key={patent.id} patent={patent} />
          ))}
          <p className="mt-4 text-xs leading-6 text-slate-500"><LocalizedText text={{ zh: "“授权信息待核”表示个人资料与公开数据库存在状态差异；详细依据见下方清单。", en: "“Grant details to verify” indicates a difference between supplied records and the public database; see the inventory for details." }} /></p>
        </section>

        <PatentCertificateGallery />

        <section id="patent-inventory" className="mt-16" aria-labelledby="patent-inventory-heading">
          <SectionHeading id="patent-inventory-heading" title={{ zh: "全部专利清单", en: "Full Patent Inventory" }} />
          <div className="mt-5"><PatentExplorer /></div>
          <p className="mt-5 text-xs leading-6 text-slate-500">
            <LocalizedText text={{ zh: "按申请号合并公开文本与授权文本。来源：公开专利记录及授权证书；", en: "Application and grant publications are merged by application number. Sources: public patent records and grant certificates. " }} />
            <a href="https://cprs.patentstar.com.cn/Search/ResultList?CurrentQuery=5ZGo55Cm6aqBL1lZ&type=cn" target="_blank" rel="noreferrer" className="academic-link"><LocalizedText text={{ zh: "专利之星检索入口（可能需要登录）", en: "Patentstar search (sign-in may be required)" }} /></a>
          </p>
        </section>

        <section className="mt-16" aria-labelledby="software-copyrights-heading">
          <SectionHeading
            id="software-copyrights-heading"
            eyebrow={copy.softwareCopyrights.eyebrow}
            title={copy.softwareCopyrights.title}
            description={copy.softwareCopyrights.description}
          />
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {softwareCopyrights.map((item, index) => (
              <SoftwareCopyrightItem key={item.id} item={item} index={index} />
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}
