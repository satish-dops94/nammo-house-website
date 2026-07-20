import type { ReactNode } from "react";
import { joinClasses } from "@/lib/utils";

type SectionLabelProps = {
  children: ReactNode;
  className?: string;
};

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <p
      className={joinClasses(
        "text-xs font-semibold tracking-[0.24em] text-accent-champagne uppercase",
        className,
      )}
    >
      {children}
    </p>
  );
}
