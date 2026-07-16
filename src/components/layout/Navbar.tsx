import Link from "next/link";
import { navigation } from "@/data/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <Container className="flex min-h-20 items-center justify-between gap-8">
        <Link href="/" className="max-w-52 font-serif text-xl leading-tight">
          Nammo House of Creations
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-text-secondary transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
          <Button href="/contact">Start a Project</Button>
        </nav>

        <details className="relative lg:hidden">
          <summary className="cursor-pointer list-none border border-border px-4 py-2 text-sm text-accent">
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
