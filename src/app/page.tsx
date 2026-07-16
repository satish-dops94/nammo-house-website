import { AboutPreview } from "@/components/sections/AboutPreview";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { HeroSection } from "@/components/sections/HeroSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesOverview } from "@/components/sections/ServicesOverview";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServicesOverview />
      <AboutPreview />
      <FeaturedProjects />
      <PhilosophySection />
      <ProcessSection />
      <ContactCTA />
    </main>
  );
}
