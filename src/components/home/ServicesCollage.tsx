import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { homeServices } from "@/data/home";
import { ServiceCollageCard } from "@/components/home/ServiceCollageCard";

const displayOrder = ["interiors", "architecture", "manufacturing", "museum"];

export function ServicesCollage() {
  const orderedServices = displayOrder.map(
    (id) => homeServices.find((service) => service.id === id)!,
  );

  return (
    <section className="bg-[#0d0d0d] py-24 md:py-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <SectionLabel>01 · The creative ecosystem</SectionLabel>
            <h2 className="mt-5 max-w-3xl font-serif text-[clamp(2.75rem,5vw,5.5rem)] leading-[0.98] text-text-primary">
              Four disciplines.<br />
              <span className="text-accent-champagne">One creative house.</span>
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-text-secondary lg:justify-self-end md:text-lg">
            Space, material, objects, and stories are developed as connected
            parts of one experience—not isolated services.
          </p>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-12">
          {orderedServices.map((service) => (
            <ServiceCollageCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
