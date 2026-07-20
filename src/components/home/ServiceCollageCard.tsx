import Image from "next/image";
import Link from "next/link";
import type { HomeService } from "@/data/home";
import { joinClasses } from "@/lib/utils";

const accentClasses = {
  bronze: "border-[#b89159]/45 focus-visible:border-[#d3ba8a] hover:border-[#d3ba8a]",
  stone: "border-[#9b9388]/45 focus-visible:border-[#c3bcb2] hover:border-[#c3bcb2]",
  burgundy: "border-[#8e4d4f]/55 focus-visible:border-[#a86668] hover:border-[#a86668]",
  metal: "border-[#777d78]/50 focus-visible:border-[#a0a7a1] hover:border-[#a0a7a1]",
};

const layoutClasses = {
  large: "min-h-[36rem] lg:col-span-7 lg:min-h-[44rem]",
  tall: "min-h-[34rem] lg:col-span-5 lg:min-h-[44rem]",
  wide: "min-h-[32rem] lg:col-span-7 lg:min-h-[36rem]",
  detail: "min-h-[32rem] lg:col-span-5 lg:min-h-[36rem]",
};

type ServiceCollageCardProps = {
  service: HomeService;
};

export function ServiceCollageCard({ service }: ServiceCollageCardProps) {
  const showDetail = service.layout === "large" || service.layout === "tall";

  return (
    <Link
      href={service.href}
      className={joinClasses(
        "group relative isolate overflow-hidden border bg-surface shadow-[0_18px_50px_rgba(0,0,0,0.24)] outline-none transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[0_30px_70px_rgba(0,0,0,0.38)] focus-visible:-translate-y-2 focus-visible:shadow-[0_30px_70px_rgba(0,0,0,0.38)]",
        accentClasses[service.accent],
        layoutClasses[service.layout],
      )}
    >
      <Image
        src={service.image}
        alt={service.imageAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 58vw"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,7,0.06)_24%,rgba(9,9,8,0.88)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 z-10 p-6 md:p-8">
        <div className="mb-5 flex items-center justify-between gap-5 text-[0.65rem] font-semibold tracking-[0.18em] uppercase">
          <span className="text-accent-champagne">{service.number}</span>
          <span className="text-white/62">{service.category}</span>
        </div>
        <h3 className="max-w-xl font-serif text-3xl leading-tight text-white md:text-4xl">
          {service.title}
        </h3>
        <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md leading-7 text-white/72">{service.description}</p>
          <span className="flex shrink-0 items-center gap-3 text-xs font-semibold tracking-[0.14em] text-accent-champagne uppercase">
            Explore service
            <span className="transition-transform group-hover:translate-x-1 group-focus-visible:translate-x-1">→</span>
          </span>
        </div>
      </div>

      {showDetail ? (
        <div className="absolute right-5 top-5 hidden h-36 w-28 overflow-hidden border-4 border-[#151515] shadow-[0_18px_36px_rgba(0,0,0,0.42)] transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-focus-visible:translate-x-1 group-focus-visible:-translate-y-1 md:block lg:h-44 lg:w-36">
          <Image
            src={service.detailImage}
            alt={service.detailAlt}
            fill
            sizes="144px"
            className="object-cover"
          />
        </div>
      ) : null}
    </Link>
  );
}
