import { navigation } from "@/data/navigation";
import Link from "next/link";
import { BrandMark } from "@/components/layout/BrandMark";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl">
      <Container className="flex min-h-28 items-center justify-between gap-3 sm:gap-8">
        <BrandMark />

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
            >
              {item.label}
            </Link>
          ))}
          <Button href="/contact">Start a Project</Button>
        </nav>

        <details className="relative xl:hidden">
          <summary className="cursor-pointer list-none border border-accent/60 px-4 py-2 text-xs tracking-[0.18em] text-accent uppercase">
            Menu
          </summary>
          <nav
            className="absolute right-0 top-14 flex w-72 flex-col gap-5 border border-border bg-surface p-6"
            aria-label="Mobile navigation"
          >
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="text-xl font-serif">
                {item.label}
              </Link>
            ))}
            <Button href="/contact" className="mt-2">
              Start a Project
            </Button>
          </nav>
        </details>
      </Container>
    </header>
  );
}
