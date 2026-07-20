import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

const serviceIndex = ["Interiors", "Architecture", "Curation", "Making"];

export function HomeHero() {
  return (
    <section className="relative isolate min-h-[calc(100svh-7rem)] overflow-hidden border-b border-border-soft bg-[#0d0d0d] py-16 md:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_35%,rgba(184,145,89,0.13),transparent_33rem),linear-gradient(115deg,#0d0d0d_0%,#141311_58%,#0c0c0b_100%)]" />
      <Container className="relative grid min-h-[calc(100svh-15rem)] items-center gap-16 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
        <div className="relative z-10 home-reveal">
          <SectionLabel>Multidisciplinary creative practice</SectionLabel>
          <h1 className="mt-7 font-serif text-[clamp(3.6rem,7.4vw,7.8rem)] leading-[0.86] tracking-[-0.035em] text-text-primary">
            Spaces.<br />
            Objects.<br />
            <span className="text-accent-champagne">Stories.</span><br />
            Experiences.
          </h1>
          <p className="mt-9 max-w-xl text-base leading-8 text-text-secondary md:text-lg">
            Nammo House of Creations brings interior design, architectural
            consultancy, museum curation, and light manufacturing into one
            connected creative practice.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/projects">Explore Our Work</Button>
            <Button href="/services" variant="secondary">
              Discover Our Services
            </Button>
          </div>
        </div>

        <div className="relative min-h-[33rem] home-reveal home-reveal-delay md:min-h-[42rem]">
          <div className="absolute right-0 top-0 h-[82%] w-[88%] overflow-hidden border border-border-soft shadow-[0_36px_90px_rgba(0,0,0,0.48)]">
            <Image
              src="/images/home/indian-residence-living.webp"
              alt="Compact Indian apartment interior concept with warm timber and cane"
              fill
              preload
              sizes="(max-width: 1024px) 88vw, 52vw"
              className="object-cover home-hero-drift"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_56%,rgba(9,9,8,0.64))]" />
            <p className="absolute bottom-5 left-5 text-[0.68rem] tracking-[0.18em] text-white/80 uppercase">
              Urban Indian residence · Concept study 01
            </p>
          </div>

          <div className="absolute bottom-[2%] left-0 h-[36%] w-[42%] overflow-hidden border-[7px] border-[#0d0d0d] shadow-[0_24px_60px_rgba(0,0,0,0.55)] home-hero-float">
            <Image
              src="/images/home/architecture-model.webp"
              alt="Architectural model and material study"
              fill
              sizes="(max-width: 1024px) 42vw, 22vw"
              className="object-cover"
            />
          </div>

          <div className="absolute right-0 top-[86%] hidden items-center gap-4 text-[0.62rem] tracking-[0.18em] text-text-muted uppercase md:flex">
            <span>12.9716° N</span>
            <span className="h-px w-16 bg-accent/55" />
            <span>77.5946° E</span>
          </div>

          <ol className="absolute -right-2 top-1/2 hidden -translate-y-1/2 translate-x-full gap-4 text-[0.58rem] tracking-[0.18em] text-text-muted uppercase 2xl:grid">
            {serviceIndex.map((service, index) => (
              <li key={service} className="flex items-center gap-3 [writing-mode:vertical-rl]">
                <span className="text-accent-champagne">0{index + 1}</span>
                {service}
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
