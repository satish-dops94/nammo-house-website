import { AboutPreview } from "@/components/sections/AboutPreview";
import { BrandMarquee } from "@/components/home/BrandMarquee";
import { HomeHero } from "@/components/home/HomeHero";
import { ServicesCollage } from "@/components/home/ServicesCollage";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { ProcessSection } from "@/components/sections/ProcessSection";

export default function Home() {
  return (
    <main>
      <HomeHero />
      <BrandMarquee />
      <ServicesCollage />
      <AboutPreview />
      <FeaturedProjects />
      <PhilosophySection />
      <ProcessSection />
      <ContactCTA />
    </main>
  );
}
