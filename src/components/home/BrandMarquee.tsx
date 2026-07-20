const statement =
  "WE DESIGN SPACES  •  SHAPE OBJECTS  •  CURATE STORIES  •  BUILD EXPERIENCES  •  ";

export function BrandMarquee() {
  return (
    <section
      aria-label="Nammo creative practice statement"
      className="group overflow-hidden border-b border-border-soft bg-surface py-5"
    >
      <div className="home-marquee flex w-max whitespace-nowrap font-serif text-[clamp(1.5rem,3vw,3rem)] tracking-[0.08em] text-transparent uppercase [-webkit-text-stroke:1px_rgba(211,186,138,0.3)] group-hover:[animation-play-state:paused]">
        <span aria-hidden="true">{statement}</span>
        <span>{statement}</span>
      </div>
    </section>
  );
}
