import { siteConfig } from "@/config/site";
import { HeroSection } from "@/components/HeroSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProjectPortfolio } from "@/components/ProjectPortfolio";
import { HowWeWorkSection } from "@/components/HowWeWorkSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { AboutSection } from "@/components/AboutSection";
import { EnquirySection } from "@/components/EnquirySection";
import { FaqSection } from "@/components/FaqSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AchievementsSection />
      <ServicesSection />
      <ProjectPortfolio showViewAllLink />
      <HowWeWorkSection />
      <WhyChooseSection />
      <AboutSection />
      <EnquirySection />
      {siteConfig.features.showFaq && <FaqSection />}
      <FinalCtaSection />
    </>
  );
}
