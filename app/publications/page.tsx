import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { PublicationExplorer } from "@/components/PublicationExplorer";
import { ScholarOverview } from "@/components/ScholarOverview";
import { UnderReviewPublications } from "@/components/UnderReviewPublications";
import { homeCopy } from "@/data/home-copy";
import { publications } from "@/data/publications";
import { sortPublications } from "@/lib/publications";

export const metadata: Metadata = {
  title: "论文",
  description: "周琦骁的论文列表，可按年份、类型和关键词筛选。"
};

export default function PublicationsPage() {
  return (
    <main>
      <Container className="pb-24 pt-14">
        <PageHeader
          eyebrow={homeCopy.pages.publications.eyebrow}
          title={homeCopy.pages.publications.title}
          description={homeCopy.pages.publications.description}
        />
        <UnderReviewPublications />
        <div className="mb-10"><ScholarOverview /></div>
        <PublicationExplorer publications={sortPublications(publications.filter((item) => item.status !== "Under review"))} />
      </Container>
    </main>
  );
}
