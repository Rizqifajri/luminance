import { HeroSection } from "@/components/hero-section";
import { LogoRevealSection } from "@/components/logo-reveal-section";
import { JourneySection } from "@/components/journey-section";
import { ListMember } from "@/components/list-member";
import { LastSection } from "@/components/last-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <LogoRevealSection />
      <JourneySection />
      <ListMember />
      <LastSection/>
    </>
  );
}
