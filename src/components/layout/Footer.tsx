import Link from "next/link";
import { navigation } from "@/data/navigation";
import { BrandMark } from "@/components/layout/BrandMark";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <Container className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <BrandMark compact />
          <p className="mt-3 max-w-md text-sm leading-6 text-text-secondary">
            A multidisciplinary creative studio shaping spaces, objects, and
            cultural experiences.
          </p>
        </div>
        <nav className="flex flex-wrap gap-5" aria-label="Footer navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-text-secondary hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
