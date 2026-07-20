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
        width={1962}
        height={801}
        sizes={compact ? "190px" : "(max-width: 420px) 170px, 230px"}
        className={joinClasses(
          "h-auto w-[170px] object-contain sm:w-[230px]",
          compact && "w-[190px] sm:w-[190px]",
        )}
      />
    </Link>
  );
}
