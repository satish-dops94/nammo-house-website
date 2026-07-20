import Image from "next/image";
import Link from "next/link";
import { joinClasses } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  compact?: boolean;
};

export function BrandMark({ className, compact = false }: BrandMarkProps) {
  return (
    <Link
      href="/"
      aria-label="Nammo House of Creations home"
      className={joinClasses("block shrink-0", className)}
    >
      <Image
        src="/images/brand/nammo-logo-transparent.png"
        alt="Nammo House of Creations"
        width={1742}
        height={583}
        sizes={compact ? "240px" : "(max-width: 420px) 190px, (max-width: 1279px) 260px, 340px"}
        className={joinClasses(
          "h-auto w-[190px] object-contain sm:w-[260px] xl:w-[340px]",
          compact && "w-[220px] sm:w-[240px] xl:w-[240px]",
        )}
      />
    </Link>
  );
}
