import Link from "next/link";

import { ContactLinks } from "@/components/ContactLinks";
import { CampusPreview } from "@/components/CampusPreview";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { LocalizedText } from "@/components/LocalizedText";
import { MetricGrid } from "@/components/MetricGrid";
import { NewsSection } from "@/components/NewsSection";
import { ScholarOverview } from "@/components/ScholarOverview";
import { PatentItem } from "@/components/PatentItem";
import { ProjectCard } from "@/components/ProjectCard";
import { PublicationItem } from "@/components/PublicationItem";
import { UnderReviewPublications } from "@/components/UnderReviewPublications";
import { ResearchInterestGrid } from "@/components/ResearchInterestGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { homeCopy } from "@/data/home-copy";
import { patents } from "@/data/patents";
import { projects } from "@/data/projects";
import { publications } from "@/data/publications";
import { researchInterests } from "@/data/research";
import { getSelectedPublications } from "@/lib/publications";

const selectedPublications = getSelectedPublications(publications.filter((item) => item.status !== "Under review"), 3);
const featuredProjects = projects.slice(0, 2);
const selectedPatents = patents.filter((patent) => patent.selected);

function MoreLink({ href, text }: { href: string; text: { zh: string; en: string } }) {
  return (
    <div className="mt-5 text-sm">
      <Link href={href} className="academic-link font-medium">
        <LocalizedText text={text} />
      </Link>
    </div>
  );
}

export default function HomePage() {
  return (
    <main>
      <Hero />

      <section className="border-b border-slate-200">
        <Container className="py-12">
          <SectionHeading
            title={homeCopy.sections.research.title}
            description={homeCopy.sections.research.description}
          />
          <ResearchInterestGrid interests={researchInterests} />
          <MetricGrid />
          <ScholarOverview compact />
        </Container>
      </section>

      <div className="border-b border-slate-200 bg-slate-50/40">
        <Container className="py-12"><NewsSection /></Container>
      </div>

      <section className="border-b border-slate-200">
        <Container className="py-12">
          <UnderReviewPublications featuredOnly />
          <SectionHeading
            title={homeCopy.sections.publications.title}
            description={homeCopy.sections.publications.description}
          />
          <div className="mt-2">
            {selectedPublications.map((publication) => (
              <PublicationItem key={publication.id} publication={publication} />
            ))}
          </div>
          <MoreLink href="/publications" text={homeCopy.sections.publications.showAll} />
        </Container>
      </section>

      <section className="border-b border-slate-200 bg-slate-50/50">
        <Container className="py-12">
          <SectionHeading
            title={homeCopy.sections.projects.title}
            description={homeCopy.sections.projects.description}
          />
          <div className="mt-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} compact />
            ))}
          </div>
          <MoreLink href="/projects" text={homeCopy.sections.projects.more} />
        </Container>
      </section>

      <section className="border-b border-slate-200">
        <Container className="py-12">
          <SectionHeading
            title={homeCopy.sections.patents.title}
            description={homeCopy.sections.patents.description}
          />
          <div className="mt-2">
            {selectedPatents.map((patent) => (
              <PatentItem key={patent.id} patent={patent} compact />
            ))}
          </div>
          <MoreLink href="/patents" text={homeCopy.sections.patents.more} />
        </Container>
      </section>

      <div className="border-b border-slate-200 bg-slate-50/40">
        <Container className="py-12"><CampusPreview /></Container>
      </div>

      <section>
        <Container className="py-12">
          <SectionHeading
            title={homeCopy.sections.contact.title}
            description={homeCopy.sections.contact.description}
          />
          <div className="mt-5">
            <ContactLinks />
          </div>
        </Container>
      </section>
    </main>
  );
}
