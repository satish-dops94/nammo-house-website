import Link from "next/link";
import type { ReactNode } from "react";
import { joinClasses } from "@/lib/utils";

type ButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary";
  className?: string;
};

export function Button({
  children,
  href,
  variant = "primary",
  className,
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={joinClasses(
        "inline-flex min-h-12 items-center justify-center border px-6 text-sm font-medium tracking-[0.12em] uppercase transition-colors",
        variant === "primary"
          ? "border-accent bg-accent text-background hover:bg-accent-soft"
          : "border-border text-text-primary hover:border-accent hover:text-accent",
        className,
      )}
    >
      {children}
    </Link>
  );
}
