import Link from "next/link";
import { joinClasses } from "@/lib/utils";

type ArrowLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function ArrowLink({ href, children, className }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={joinClasses(
        "group/link inline-flex min-h-11 items-center gap-3 text-xs font-semibold tracking-[0.16em] text-accent-champagne uppercase outline-none transition-colors hover:text-text-primary focus-visible:text-text-primary",
        className,
      )}
    >
      {children}
      <span aria-hidden="true" className="transition-transform group-hover/link:translate-x-1 group-focus-visible/link:translate-x-1">
        →
      </span>
    </Link>
  );
}
