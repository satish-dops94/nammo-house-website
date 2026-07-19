import Link from "next/link";
import type { Project } from "@/types";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group">
      <Link href={`/projects/${project.slug}`}>
        <div className="aspect-[4/3] border border-border bg-[linear-gradient(135deg,#24211c,#111_55%,#302718)] transition-colors group-hover:border-accent" />
        <p className="mt-5 text-xs tracking-[0.18em] text-accent uppercase">
          {project.label} · {project.category}
        </p>
        <h3 className="royal-heading mt-3 font-serif text-3xl transition-colors group-hover:text-accent-bright">
          {project.title}
        </h3>
        <p className="mt-3 leading-7 text-text-secondary">
          {project.description}
        </p>
      </Link>
    </article>
  );
}
