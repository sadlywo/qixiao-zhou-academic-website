import { PublicationItem } from "@/components/PublicationItem";
import { SectionHeading } from "@/components/SectionHeading";
import { publications } from "@/data/publications";

export function UnderReviewPublications({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const manuscripts = publications.filter((item) => item.status === "Under review" && (!featuredOnly || item.selected));
  return <section id="under-review" className="mb-10" aria-labelledby="under-review-heading">
    <SectionHeading id="under-review-heading" title={{ zh: "在审论文", en: "Manuscripts Under Review" }} />
    {manuscripts.map((publication) => <PublicationItem key={publication.id} publication={publication} />)}
  </section>;
}
