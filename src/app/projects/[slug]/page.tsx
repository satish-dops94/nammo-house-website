import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  return project
    ? { title: project.title, description: project.description }
    : { title: "Project Not Found" };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <section className="py-24 md:py-36">
        <Container>
          <p className="eyebrow">
            {project.label} · {project.category}
          </p>
          <h1 className="gold-heading mt-5 max-w-5xl font-serif text-5xl leading-tight md:text-8xl">
            {project.title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-text-secondary">
            {project.description}
          </p>
        </Container>
      </section>
      <Container>
        <div className="aspect-[16/8] border border-border bg-[linear-gradient(135deg,#2a251d,#111_55%,#382e1c)]" />
      </Container>
      <section className="py-24 md:py-32">
        <Container className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="eyebrow">Project framework</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="border border-border px-3 py-2 text-xs text-accent">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {[
              ["Overview", "The intent, context, and opportunity behind the study."],
              ["Design direction", "The spatial, material, and narrative principles guiding the concept."],
              ["Materials & mood", "A future home for palettes, references, and tactile decisions."],
              ["Outcome & vision", "How the idea could evolve through detailing and collaboration."],
            ].map(([title, copy]) => (
              <div key={title} className="border-t border-border pt-5">
                <h2 className="gold-heading font-serif text-2xl">{title}</h2>
                <p className="mt-3 leading-7 text-text-secondary">{copy}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
