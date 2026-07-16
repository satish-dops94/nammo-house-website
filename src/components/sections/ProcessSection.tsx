import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = ["Discover", "Design", "Detail", "Deliver"];

export function ProcessSection() {
  return (
    <section className="bg-surface py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow="Our process" title="From intent to experience." />
        <ol className="mt-14 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step} className="border-b border-r border-border p-7">
              <span className="text-sm text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-14 font-serif text-3xl">{step}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
