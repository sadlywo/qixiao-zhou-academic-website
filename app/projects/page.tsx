import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { AcademicExchange } from "@/components/AcademicExchange";
import { ProjectCard } from "@/components/ProjectCard";
import { homeCopy } from "@/data/home-copy";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "项目",
  description: "海洋工程传感与智能监测方向的代表性科研项目。"
};

export default function ProjectsPage() {
  return (
    <main>
      <Container className="pb-24 pt-14">
        <PageHeader
          eyebrow={homeCopy.pages.projects.eyebrow}
          title={homeCopy.pages.projects.title}
          description={homeCopy.pages.projects.description}
        />
        <div>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <AcademicExchange />
      </Container>
    </main>
  );
}
