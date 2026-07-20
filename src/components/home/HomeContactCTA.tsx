import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function HomeContactCTA() {
  return (
    <section className="bg-[#e5d8c3] py-24 text-[#302920] md:py-36">
      <Container className="text-center">
        <p className="text-xs font-semibold tracking-[0.24em] text-[#895f32] uppercase">
          Begin a conversation
        </p>
        <h2 className="mx-auto mt-6 max-w-5xl font-serif text-[clamp(3rem,6vw,6.6rem)] leading-[0.96]">
          Every meaningful project begins with a conversation.
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#62584d] md:text-lg">
          Tell us about the space, object, or experience you are trying to
          create.
        </p>
        <Link
          href="/contact"
          className="mt-10 inline-flex min-h-13 items-center bg-[#7a512b] px-8 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#5f3d20] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7a512b]"
        >
          Discuss Your Project
        </Link>
      </Container>
    </section>
  );
}
