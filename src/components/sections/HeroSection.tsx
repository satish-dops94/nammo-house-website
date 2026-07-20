import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-7rem)] items-center overflow-hidden border-b border-border py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_42%,rgba(217,170,79,0.18),transparent_22%),linear-gradient(105deg,#070706_15%,#15120d_58%,#080807)]" />
      <div className="absolute -right-[8%] top-[8%] h-[84%] w-[48%] skew-x-[-14deg] border-l border-accent/35 bg-[linear-gradient(135deg,rgba(217,170,79,0.08),transparent_45%)]" />
      <div className="absolute right-[12%] top-[15%] h-[65%] w-px rotate-[28deg] bg-accent/55" />
      <Container className="relative">
        <p className="eyebrow">Multidisciplinary creative studio</p>
        <h1 className="royal-heading mt-7 max-w-5xl font-serif text-5xl leading-[1.04] md:text-7xl lg:text-[5.4rem]">
          Creating spaces.<br />
          Building ideas.<br />
          <span className="gold-heading">Preserving heritage.</span>
        </h1>
        <div className="my-8 flex items-center gap-3" aria-hidden="true">
          <span className="h-px w-14 bg-accent/65" />
          <span className="text-lg text-accent-bright">◆</span>
          <span className="h-px w-14 bg-accent/65" />
        </div>
        <p className="max-w-2xl text-lg leading-8 text-text-secondary">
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
