import { Container } from "@/components/ui/Container";

export function PhilosophySection() {
  return (
    <section className="border-y border-border py-24 md:py-32">
      <Container className="grid gap-8 md:grid-cols-2 md:items-end">
        <div>
          <p className="eyebrow">Design philosophy</p>
          <h2 className="gold-heading mt-5 font-serif text-5xl leading-tight md:text-7xl">
            Experiences, not just spaces.
          </h2>
        </div>
        <p className="max-w-xl text-lg leading-8 text-text-secondary">
          We approach every brief as a relationship between form, function,
          atmosphere, and identity—building ideas that are considered from the
          first line to the final detail.
        </p>
      </Container>
    </section>
  );
}
