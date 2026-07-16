import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] items-end overflow-hidden border-b border-border py-20">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(200,169,106,0.08),transparent_45%),linear-gradient(135deg,#1f1b16,#0d0d0d_55%)]" />
      <div className="absolute right-[12%] top-[15%] h-[55%] w-px rotate-[28deg] bg-accent/40" />
      <Container className="relative">
        <p className="eyebrow">Multidisciplinary creative studio</p>
        <h1 className="mt-6 max-w-5xl font-serif text-5xl leading-[1.02] md:text-7xl lg:text-8xl">
          Designing spaces, objects, and cultural experiences with intention.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-text-secondary">
          Nammo House of Creations brings together interior design,
          architectural consultancy, light manufacturing, and museum curation
          under one creative direction.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/projects">View Portfolio</Button>
          <Button href="/services" variant="secondary">
            Explore Services
          </Button>
        </div>
      </Container>
    </section>
  );
}
