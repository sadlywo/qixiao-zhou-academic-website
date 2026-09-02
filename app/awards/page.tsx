import type { Metadata } from "next";

import { AwardList } from "@/components/AwardList";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { awards } from "@/data/awards";
import { homeCopy } from "@/data/home-copy";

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
        <AwardList awards={awards} />
      </Container>
    </main>
  );
}
