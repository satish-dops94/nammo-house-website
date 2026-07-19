import type { Metadata } from "next";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "About",
  description: "The vision and multidisciplinary approach behind the studio.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="border-b border-border py-24 md:py-36">
        <Container>
          <SectionHeading
            eyebrow="About the studio"
            title="Built around the belief that creative environments should carry meaning."
            description="Nammo House of Creations is an emerging multidisciplinary studio connecting space, objects, materials, and cultural narratives under one thoughtful direction."
          />
        </Container>
      </section>
      <section className="py-24 md:py-32">
        <Container className="grid gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Our mission</p>
            <p className="royal-heading mt-5 font-serif text-4xl leading-tight">
              To shape clear, resonant experiences through craft, curiosity,
              and close attention to detail.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((service) => (
              <div key={service.slug} className="border border-border bg-surface p-6">
                <h2 className="gold-heading font-serif text-2xl">{service.title}</h2>
                <p className="mt-3 text-sm leading-6 text-text-secondary">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <section className="border-y border-border bg-surface py-24">
        <Container>
          <p className="eyebrow">Looking forward</p>
          <h2 className="gold-heading mt-5 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            A growing studio archive, shaped project by project and idea by idea.
          </h2>
          <p className="mt-6 max-w-2xl leading-8 text-text-secondary">
            The team and portfolio will evolve over time. This first chapter
            focuses on the studio&apos;s point of view and the disciplines it is
            prepared to explore.
          </p>
        </Container>
      </section>
      <ContactCTA />
    </main>
  );
}
