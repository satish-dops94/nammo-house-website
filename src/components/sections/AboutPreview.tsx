import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function AboutPreview() {
  return (
    <section className="border-y border-border bg-surface py-24 md:py-32">
      <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <p className="eyebrow">The studio</p>
        <div>
          <p className="royal-heading font-serif text-4xl leading-tight md:text-6xl">
            We create environments that connect space, material, story, and
            human experience.
          </p>
          <Button href="/about" variant="secondary" className="mt-10">
            About the Studio
          </Button>
        </div>
      </Container>
    </section>
  );
}
