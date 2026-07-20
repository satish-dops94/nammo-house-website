import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function StudioPhilosophy() {
  return (
    <section className="bg-[#24211e] py-24 md:py-40">
      <Container className="grid gap-12 lg:grid-cols-[0.36fr_1fr]">
        <SectionLabel>05 · Studio philosophy</SectionLabel>
        <div>
          <blockquote className="font-serif text-[clamp(2.6rem,5vw,5.5rem)] leading-[1.03] text-text-primary">
            “We believe the most meaningful environments emerge when form,
            function, material, and story are considered together.”
          </blockquote>
          <p className="mt-10 max-w-2xl text-base leading-8 text-text-secondary md:text-lg">
            Nammo House of Creations works across disciplines to build spaces
            and experiences that feel coherent, purposeful, and distinctly
            their own.
          </p>
        </div>
      </Container>
    </section>
  );
}
