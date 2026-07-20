import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Interior Design & Decoration",
  description:
    "Residential and commercial interiors shaped around the way you live, work, and experience space.",
};

const designAreas = [
  {
    number: "01",
    title: "Residential Interiors",
    copy: "Homes planned around everyday rituals, personal expression, comfort, and the changing needs of the people who inhabit them.",
    image: "/images/services/interior-design/residential.jpg",
    alt: "Warm, light-filled contemporary living room used as an editorial reference",
  },
  {
    number: "02",
    title: "Commercial & Workplace Interiors",
    copy: "Purposeful environments that bring together brand identity, intuitive movement, operational clarity, and a welcoming human scale.",
    image: "/images/services/interior-design/commercial.jpg",
    alt: "Bright contemporary shared interior used as an editorial reference",
  },
  {
    number: "03",
    title: "Interior Styling & Decoration",
    copy: "A considered layer of furniture, textiles, lighting, art, objects, and colour that gives a space its atmosphere and character.",
    image: "/images/services/interior-design/styling.jpg",
    alt: "Light interior with curated furniture and artwork used as an editorial reference",
  },
  {
    number: "04",
    title: "Bespoke Interior Elements",
    copy: "Custom furniture, built-ins, display pieces, and crafted details developed in conversation with the architecture around them.",
    image: "/images/services/interior-design/bespoke.jpg",
    alt: "Contemporary interior with custom timber elements used as an editorial reference",
  },
];

const process = [
  ["01", "Discover", "We listen to how you live, what you value, and what the space needs to make possible."],
  ["02", "Define", "We translate the brief into spatial priorities, an atmosphere, a material direction, and a clear scope."],
  ["03", "Develop", "Layouts, lighting, furniture, finishes, details, and bespoke elements are resolved as one connected idea."],
  ["04", "Realise", "We support the idea through coordination, selection, fabrication guidance, styling, and final refinement."],
];

const studies = [
  {
    label: "Concept study · Residential",
    title: "A home organised around light and pause",
    image: "/images/services/interior-design/hero.jpg",
    alt: "Warm minimalist living room used as a concept reference",
  },
  {
    label: "Concept study · Material language",
    title: "Timber, brushed metal, linen, and quiet colour",
    image: "/images/services/interior-design/materials.jpg",
    alt: "Layered interior material and furniture palette used as a concept reference",
  },
  {
    label: "Concept study · Personal space",
    title: "A restful room shaped by proportion and texture",
    image: "/images/services/interior-design/study.jpg",
    alt: "Warm contemporary bedroom used as a concept reference",
  },
];

export default function InteriorDesignPage() {
  return (
    <main className="bg-[#f3eee4] text-[#29251f]">
      <section className="relative isolate min-h-[calc(100svh-7rem)] overflow-hidden">
        <Image
          src="/images/services/interior-design/hero.jpg"
          alt="Warm minimalist living space with natural materials"
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,17,13,0.8)_0%,rgba(20,17,13,0.45)_47%,rgba(20,17,13,0.08)_100%)]" />
        <div className="relative mx-auto flex min-h-[calc(100svh-7rem)] w-full max-w-7xl items-end px-6 py-16 lg:px-10 lg:py-24">
          <div className="max-w-4xl text-[#fff9ed]">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#e4ba72] uppercase">
              Interior Design & Decoration
            </p>
            <h1 className="mt-6 font-serif text-5xl leading-[1.04] md:text-7xl lg:text-[5.75rem]">
              Interiors shaped around the way you live.
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-8 text-[#eee5d8] md:text-lg">
              Residential and commercial interiors brought together through
              spatial planning, material, light, furniture, decoration, custom
              fabrication, and curatorial thinking.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="bg-[#b17b39] px-7 py-4 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#8d5f2d]"
              >
                Discuss your space
              </Link>
              <Link
                href="#selected-studies"
                className="border border-[#eedab7]/70 px-7 py-4 text-xs font-semibold tracking-[0.16em] text-[#fff9ed] uppercase transition-colors hover:bg-white/10"
              >
                Explore concept studies
              </Link>
            </div>
          </div>
        </div>
        <p className="absolute bottom-5 right-6 text-[0.65rem] tracking-[0.12em] text-white/75 uppercase lg:right-10">
          Editorial reference image · Not a Nammo project
        </p>
      </section>

      <section className="px-6 py-24 lg:px-10 lg:py-36">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#9b682f] uppercase">
              Beyond decoration
            </p>
            <div className="mt-6 h-px w-24 bg-[#b17b39]" />
          </div>
          <div>
            <h2 className="max-w-4xl font-serif text-4xl leading-tight text-[#342b22] md:text-6xl">
              A meaningful interior begins with people—not a style catalogue.
            </h2>
            <div className="mt-10 grid gap-8 text-base leading-8 text-[#62584d] md:grid-cols-2 md:text-lg">
              <p>
                We begin with routines, memories, movement, and the qualities
                that make a space feel personal. Planning and atmosphere are
                developed together, so beauty never arrives at the expense of
                ease or usefulness.
              </p>
              <p>
                The result is not a prescribed look. It is a coherent language
                of proportion, natural materials, warm light, sculptural form,
                and crafted detail—made specific to its users and context.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#c7b79e] bg-[#e9e0d2] px-6 py-24 lg:px-10 lg:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#9b682f] uppercase">
                What we design
              </p>
              <h2 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">
                From the room to the detail.
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-[#62584d] lg:justify-self-end">
              A connected interior practice that can work across planning,
              selection, styling, and custom-made elements.
            </p>
          </div>

          <div className="mt-16 space-y-20 lg:space-y-28">
            {designAreas.map((area, index) => (
              <article
                key={area.title}
                className="grid gap-8 lg:grid-cols-12 lg:items-center"
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden lg:col-span-7 ${index % 2 ? "lg:col-start-6" : ""}`}
                >
                  <Image
                    src={area.image}
                    alt={area.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.025]"
                  />
                  <span className="absolute bottom-4 left-4 bg-[#f3eee4]/95 px-3 py-2 text-[0.6rem] tracking-[0.12em] text-[#6a5c4d] uppercase">
                    Editorial reference · Not project photography
                  </span>
                </div>
                <div
                  className={`lg:col-span-4 ${index % 2 ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-9"}`}
                >
                  <p className="font-serif text-2xl text-[#a56e32]">{area.number}</p>
                  <h3 className="mt-5 font-serif text-4xl leading-tight text-[#342b22]">
                    {area.title}
                  </h3>
                  <p className="mt-6 text-base leading-8 text-[#62584d]">
                    {area.copy}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-10 lg:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#9b682f] uppercase">
              A clear process
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">
              Thoughtful decisions, made in the right order.
            </h2>
          </div>
          <ol className="mt-16 border-t border-[#aa987e]">
            {process.map(([number, title, copy]) => (
              <li
                key={title}
                className="grid gap-5 border-b border-[#c7b79e] py-8 md:grid-cols-[0.2fr_0.7fr_1.1fr] md:items-start md:py-10"
              >
                <span className="font-serif text-2xl text-[#a56e32]">{number}</span>
                <h3 className="font-serif text-3xl text-[#342b22]">{title}</h3>
                <p className="max-w-xl leading-7 text-[#62584d]">{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="overflow-hidden bg-[#d9cbb7] px-6 py-24 lg:px-10 lg:py-36">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="relative min-h-[34rem]">
            <div className="absolute left-0 top-0 h-[64%] w-[72%] overflow-hidden">
              <Image
                src="/images/services/interior-design/materials.jpg"
                alt="Warm interior palette with timber and crafted details"
                fill
                sizes="(max-width: 1024px) 70vw, 32vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 h-[55%] w-[58%] overflow-hidden border-[10px] border-[#d9cbb7]">
              <Image
                src="/images/services/interior-design/bespoke.jpg"
                alt="Close view of timber, stone, and furniture forms"
                fill
                sizes="(max-width: 1024px) 55vw, 26vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-[8%] left-[8%] grid h-28 w-28 place-items-center rounded-full bg-[#9a6835] text-center text-[0.65rem] tracking-[0.12em] text-white uppercase">
              Material
              <br /> language
            </div>
          </div>
          <div className="lg:pl-10">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#835322] uppercase">
              Tactile by nature
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#342b22] md:text-6xl">
              A palette should be felt before it is named.
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-8 text-[#5c5146]">
              Stone with variation. Timber that will deepen over time. Linen,
              cane, metal, handmade surfaces, and colours drawn from the place
              itself. Indian craft can enter quietly—through technique,
              proportion, joinery, or the hand of a maker rather than as motif
              alone.
            </p>
            <p className="mt-6 text-xs tracking-[0.12em] text-[#756553] uppercase">
              Editorial imagery · Material reference only
            </p>
          </div>
        </div>
      </section>

      <section id="selected-studies" className="px-6 py-24 lg:px-10 lg:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#9b682f] uppercase">
              Selected spaces, studies and ideas
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">
              An evolving interior point of view.
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#62584d]">
              These are visual concept directions and editorial references.
              They are not presented as completed Nammo commissions.
            </p>
          </div>
          <div className="mt-16 grid gap-12 md:grid-cols-12">
            {studies.map((study, index) => (
              <article
                key={study.title}
                className={index === 0 ? "md:col-span-7" : "md:col-span-5"}
              >
                <div className={`relative overflow-hidden ${index === 0 ? "aspect-[5/4]" : "aspect-[4/5]"}`}>
                  <Image
                    src={study.image}
                    alt={study.alt}
                    fill
                    sizes={index === 0 ? "(max-width: 768px) 100vw, 58vw" : "(max-width: 768px) 100vw, 42vw"}
                    className="object-cover"
                  />
                </div>
                <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-[#9b682f] uppercase">
                  {study.label}
                </p>
                <h3 className="mt-3 max-w-xl font-serif text-3xl leading-tight text-[#342b22]">
                  {study.title}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#c7b79e] bg-[#ece3d6] px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#9b682f] uppercase">
              One studio, connected capabilities
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">
              Ideas carried beyond the interior plan.
            </h2>
          </div>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {[
              ["Architectural Consultancy", "Planning and architectural thinking that give the interior a stronger spatial foundation."],
              ["Light Manufacturing", "Custom elements and fabrication support developed in step with the design intent."],
              ["Museum Curations", "Narrative, display, and visitor-experience thinking for spaces with stories to tell."],
              ["Interior Design", "A single creative direction connecting space, material, furniture, object, and atmosphere."],
            ].map(([title, copy]) => (
              <div key={title} className="border-t border-[#aa987e] pt-5">
                <h3 className="font-serif text-2xl text-[#342b22]">{title}</h3>
                <p className="mt-3 leading-7 text-[#62584d]">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 text-center lg:px-10 lg:py-36">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#9b682f] uppercase">
            Begin with a conversation
          </p>
          <h2 className="mt-5 font-serif text-5xl leading-tight text-[#342b22] md:text-7xl">
            What should your space make possible?
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#62584d]">
            Tell us about the people, the place, and the feeling you want to
            create. We&apos;ll help shape the right starting point.
          </p>
          <Link
            href="/contact"
            className="mt-10 inline-flex bg-[#9a6835] px-8 py-4 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#74481f]"
          >
            Start an interior project
          </Link>
        </div>
      </section>
    </main>
  );
}
