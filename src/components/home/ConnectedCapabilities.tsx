import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { capabilities } from "@/data/home";

export function ConnectedCapabilities() {
  return (
    <section className="border-y border-border-soft bg-[#171614] py-24 md:py-36">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <SectionLabel>03 · Connected capabilities</SectionLabel>
          <h2 className="mt-5 font-serif text-[clamp(2.75rem,5vw,5.25rem)] leading-[0.98] text-text-primary">
            Four disciplines.<br />
            <span className="text-accent-champagne">One creative direction.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-text-secondary md:text-lg">
            Ideas move between architecture, interiors, fabrication, and
            curation, allowing each project to be considered as one complete
            experience.
          </p>
        </div>

        <div className="relative mt-20">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-[linear-gradient(90deg,transparent,rgba(211,186,138,0.38)_14%,rgba(211,186,138,0.38)_86%,transparent)] md:block" />
          <div className="absolute bottom-6 left-8 top-6 w-px bg-[linear-gradient(180deg,transparent,rgba(211,186,138,0.35)_12%,rgba(211,186,138,0.35)_88%,transparent)] md:hidden" />
          <ol className="relative grid gap-8 md:grid-cols-4">
            {capabilities.map((capability) => (
              <li
                key={capability.title}
                className="group grid grid-cols-[4rem_1fr] gap-5 md:block md:text-center"
              >
                <span className="relative z-10 grid h-16 w-16 place-items-center rounded-full border border-border bg-surface text-xs text-accent-champagne transition-colors group-hover:border-accent-champagne group-hover:bg-surface-elevated md:mx-auto">
                  {capability.number}
                </span>
                <div>
                  <h3 className="font-serif text-2xl text-text-primary md:mt-6">
                    {capability.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-text-secondary">
                    {capability.copy}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="mx-auto mt-16 max-w-2xl border border-border-soft bg-surface/65 px-6 py-5 text-center font-serif text-2xl leading-snug text-text-primary">
          Space, object, and story considered together.
        </p>
      </Container>
    </section>
  );
}
