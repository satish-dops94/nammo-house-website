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
        "inline-flex min-h-12 items-center justify-center border px-6 text-xs font-semibold tracking-[0.16em] uppercase transition-all",
        variant === "primary"
          ? "border-accent bg-[linear-gradient(110deg,#a87429,#e0b45c)] text-background shadow-[0_8px_30px_rgba(217,170,79,0.12)] hover:border-accent-bright hover:brightness-110"
          : "border-accent/60 text-accent-bright hover:border-accent-bright hover:bg-accent/10",
        className,
      )}
    >
      {children}
    </Link>
  );
}
