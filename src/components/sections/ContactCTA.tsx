import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function ContactCTA() {
  return (
    <section className="py-24 md:py-36">
      <Container className="text-center">
        <p className="eyebrow">Begin a conversation</p>
        <h2 className="gold-heading mx-auto mt-5 max-w-4xl font-serif text-4xl leading-tight md:text-7xl">
          Have a space, object, or cultural idea in mind?
        </h2>
        <p className="mt-6 text-lg text-text-secondary">
          Let&apos;s shape it into a meaningful experience.
        </p>
        <Button href="/contact" className="mt-10">
          Start a Conversation
        </Button>
      </Container>
    </section>
  );
}
