import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "An evolving archive of design concepts and prototype directions.",
};

export default function ProjectsPage() {
  return (
    <main>
      <section className="border-b border-border py-24 md:py-36">
        <Container>
          <SectionHeading
            eyebrow="Projects & portfolio"
            title="An evolving archive of works, studies, and possibilities."
            description="This early collection is intentionally presented as concept studies, design templates, and prototype directions—not completed client commissions."
          />
        </Container>
      </section>
      <section className="py-24 md:py-32">
        <Container className="grid gap-x-6 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </Container>
      </section>
    </main>
  );
}
