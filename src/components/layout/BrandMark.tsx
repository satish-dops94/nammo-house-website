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
      className={joinClasses("brand-lockup group", className)}
    >
      <span className={joinClasses("brand-monogram", compact && "brand-monogram-compact")}>
        N
      </span>
      <span className="brand-wording">
        <span className={joinClasses("brand-name", compact && "brand-name-compact")}>
          Nammo
        </span>
        <span className="brand-subtitle">House of Creations</span>
      </span>
    </Link>
  );
}
