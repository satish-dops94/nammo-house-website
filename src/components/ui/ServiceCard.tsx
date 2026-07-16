import Link from "next/link";
import type { Service } from "@/types";

type ServiceCardProps = {
  service: Service;
  index: number;
};

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex min-h-72 flex-col justify-between border border-border bg-surface p-7 transition-colors hover:border-accent"
    >
      <span className="text-sm tracking-[0.2em] text-accent">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h3 className="font-serif text-3xl text-text-primary group-hover:text-accent">
          {service.title}
        </h3>
        <p className="mt-4 leading-7 text-text-secondary">
          {service.description}
        </p>
        <span className="mt-6 inline-block text-sm tracking-widest text-accent uppercase">
          Explore service
        </span>
      </div>
    </Link>
  );
}
