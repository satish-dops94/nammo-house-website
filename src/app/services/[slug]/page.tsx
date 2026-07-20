import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Container } from "@/components/ui/Container";
import { getService, services } from "@/data/services";

export function generateStaticParams() {
  return services
    .filter((service) => service.slug !== "interior-design")
    .map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  return service
    ? { title: service.title, description: service.description }
    : { title: "Service Not Found" };
}

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  return (
    <main>
      <section className="border-b border-border py-24 md:py-36">
        <Container>
          <p className="eyebrow">Service</p>
          <h1 className="gold-heading mt-5 max-w-5xl font-serif text-5xl leading-tight md:text-8xl">
            {service.title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-text-secondary">
            {service.description}
          </p>
        </Container>
      </section>
      <section className="py-24 md:py-32">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Areas of focus</p>
            <h2 className="royal-heading mt-5 font-serif text-4xl md:text-6xl">
              Thoughtful support from first idea to fine detail.
            </h2>
          </div>
          <ul className="border-t border-border">
            {service.focusAreas.map((area, index) => (
              <li
                key={area}
                className="flex gap-5 border-b border-border py-5 text-lg"
              >
                <span className="text-sm text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {area}
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <ContactCTA />
    </main>
  );
}
