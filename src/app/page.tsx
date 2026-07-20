import { BrandMarquee } from "@/components/home/BrandMarquee";
import { ConnectedCapabilities } from "@/components/home/ConnectedCapabilities";
import { FeaturedProject } from "@/components/home/FeaturedProject";
import { HomeContactCTA } from "@/components/home/HomeContactCTA";
import { HomeHero } from "@/components/home/HomeHero";
import { MaterialProcessGallery } from "@/components/home/MaterialProcessGallery";
import { ServicesCollage } from "@/components/home/ServicesCollage";
import { StudioPhilosophy } from "@/components/home/StudioPhilosophy";

export default function Home() {
  return (
    <main>
      <HomeHero />
      <BrandMarquee />
      <ServicesCollage />
      <FeaturedProject />
      <ConnectedCapabilities />
      <MaterialProcessGallery />
      <StudioPhilosophy />
      <HomeContactCTA />
    </main>
  );
}
