import Image from "next/image";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { featuredConcept } from "@/data/home";

const supportingStudies = [
  {
    title: "A workplace for focus and exchange",
    label: "Commercial Interior · Concept direction",
    image: "/images/home/corporate-workplace.webp",
    alt: "Medium-sized Indian corporate workplace concept",
  },
  {
    title: "A neighbourhood boutique with a crafted rhythm",
    label: "Retail Interior · Concept direction",
    image: "/images/home/retail-boutique.webp",
    alt: "Compact Indian lifestyle boutique concept",
  },
];

export function FeaturedProject() {
  return (
    <section className="bg-surface py-24 md:py-36">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <div className="relative aspect-[5/4] overflow-hidden shadow-[var(--shadow-deep)]">
            <Image
              src={featuredConcept.image}
              alt={featuredConcept.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 64vw"
              className="object-cover transition-transform duration-700 hover:scale-[1.025]"
            />
            <span className="absolute left-5 top-5 bg-[#11110f]/88 px-4 py-3 text-[0.62rem] tracking-[0.18em] text-accent-champagne uppercase backdrop-blur-sm">
              Concept study · Not a completed commission
            </span>
          </div>

          <div className="lg:pl-5">
            <SectionLabel>02 · {featuredConcept.eyebrow}</SectionLabel>
            <h2 className="mt-5 font-serif text-[clamp(2.75rem,5vw,5.25rem)] leading-[0.98] text-text-primary">
              {featuredConcept.title}
            </h2>
            <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-accent-champagne uppercase">
              {featuredConcept.category}
            </p>
            <p className="mt-8 text-base leading-8 text-text-secondary md:text-lg">
              {featuredConcept.narrative}
            </p>
            <dl className="mt-9 grid gap-4 border-y border-border-soft py-6 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {featuredConcept.metadata.map((item, index) => (
                <div key={item}>
                  <dt className="text-[0.62rem] tracking-[0.16em] text-text-muted uppercase">
                    0{index + 1}
                  </dt>
                  <dd className="mt-2 text-sm text-text-secondary">{item}</dd>
                </div>
              ))}
            </dl>
            <ArrowLink href={featuredConcept.href} className="mt-7">
              View concept study
            </ArrowLink>
          </div>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:ml-[18%]">
          {supportingStudies.map((study) => (
            <article key={study.title} className="group">
              <div className="relative aspect-[16/10] overflow-hidden border border-border-soft">
                <Image
                  src={study.image}
                  alt={study.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                />
              </div>
              <p className="mt-5 text-[0.66rem] tracking-[0.16em] text-accent-champagne uppercase">
                {study.label}
              </p>
              <h3 className="mt-3 max-w-lg font-serif text-3xl leading-tight text-text-primary">
                {study.title}
              </h3>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
