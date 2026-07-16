import type { Metadata } from "next";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore the four creative disciplines within Nammo House.",
};

export default function ServicesPage() {
  return (
    <main>
      <section className="border-b border-border py-24 md:py-36">
        <Container>
          <SectionHeading
            eyebrow="Services"
            title="Distinct disciplines, connected by one design vision."
            description="From spatial planning to storytelling and fabrication, every service is guided by clarity, craft, and human experience."
          />
        </Container>
      </section>
      <section className="py-24 md:py-32">
        <Container className="grid gap-5 md:grid-cols-2">
          {services.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </Container>
      </section>
      <ContactCTA />
    </main>
  );
}
