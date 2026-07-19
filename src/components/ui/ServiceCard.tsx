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
      className="group relative flex min-h-72 flex-col justify-between overflow-hidden border border-border bg-[linear-gradient(145deg,#191713,#0d0d0c_65%)] p-7 shadow-[0_18px_50px_rgba(0,0,0,0.3)] transition-all hover:-translate-y-1 hover:border-accent-bright"
    >
      <span className="absolute -right-8 -top-8 h-28 w-28 rounded-full border border-accent/15 transition-transform group-hover:scale-125" />
      <span className="text-sm tracking-[0.2em] text-accent">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div>
        <h3 className="gold-heading font-serif text-3xl">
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
