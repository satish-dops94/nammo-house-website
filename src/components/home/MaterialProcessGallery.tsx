import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { materialProcess } from "@/data/home";
import { joinClasses } from "@/lib/utils";

const ratioClasses = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

const placementClasses = [
  "md:col-span-4 md:mt-16",
  "md:col-span-5",
  "md:col-span-3 md:mt-28",
  "md:col-span-5 md:ml-[15%]",
  "md:col-span-4 md:mt-[-3rem]",
];

export function MaterialProcessGallery() {
  return (
    <section className="bg-[#0d0d0d] py-24 md:py-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <SectionLabel>04 · Materials, process, making</SectionLabel>
            <h2 className="mt-5 font-serif text-[clamp(2.75rem,5vw,5.25rem)] leading-[0.98] text-text-primary">
              From idea<br />
              <span className="text-accent-champagne">to material.</span>
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-text-secondary lg:justify-self-end md:text-lg">
            We move between sketching, planning, material exploration, making,
            and final composition—keeping design intent connected throughout
            the process.
          </p>
        </div>

        <div className="mt-16 grid gap-x-5 gap-y-10 md:grid-cols-12 md:items-start">
          {materialProcess.map((item, index) => (
            <figure
              key={item.title}
              className={joinClasses("group", placementClasses[index])}
            >
              <div
                className={joinClasses(
                  "relative overflow-hidden border border-border-soft bg-surface shadow-[0_18px_45px_rgba(0,0,0,0.32)]",
                  ratioClasses[item.ratio as keyof typeof ratioClasses],
                )}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                />
              </div>
              <figcaption className="mt-4 flex items-start justify-between gap-4 border-t border-border-soft pt-4">
                <span className="text-[0.65rem] tracking-[0.18em] text-accent-champagne uppercase">
                  {item.label}
                </span>
                <span className="max-w-44 text-right text-sm text-text-secondary">
                  {item.title}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
