import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a conversation with Nammo House of Creations.",
};

const fieldClass =
  "mt-2 min-h-12 w-full border border-border bg-surface px-4 text-text-primary outline-none transition-colors focus:border-accent";

export default function ContactPage() {
  return (
    <main className="py-24 md:py-36">
      <Container className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Tell us what you are trying to create."
            description="Share the early shape of your idea. This form is a presentation-ready placeholder until enquiry handling is connected in a later phase."
          />
          <div className="mt-10 space-y-2 text-text-secondary">
            <p>Location: To be added</p>
            <p>Email: To be added</p>
            <p>Social links: To be added</p>
          </div>
        </div>
        <form className="grid gap-6 border border-border bg-surface p-6 md:p-9">
          <label>
            Name
            <input className={fieldClass} type="text" name="name" autoComplete="name" />
          </label>
          <div className="grid gap-6 md:grid-cols-2">
            <label>
              Email
              <input className={fieldClass} type="email" name="email" autoComplete="email" />
            </label>
            <label>
              Phone
              <input className={fieldClass} type="tel" name="phone" autoComplete="tel" />
            </label>
          </div>
          <label>
            Service interest
            <select className={fieldClass} name="service" defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              {services.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.title}
                </option>
              ))}
              <option value="general">General Enquiry</option>
            </select>
          </label>
          <label>
            Message
            <textarea className={`${fieldClass} min-h-40 py-3`} name="message" />
          </label>
          <button
            type="button"
            className="min-h-12 border border-accent bg-accent px-6 text-sm font-medium tracking-[0.12em] text-background uppercase"
          >
            Send Enquiry
          </button>
        </form>
      </Container>
    </main>
  );
}
