import { PageLayout } from "@/components/layout/page-layout";
import { CtaSection } from "@/sections/cta-section";
import { HeroSection } from "@/sections/hero-section";
import { PortfolioSection } from "@/sections/portfolio-section";
import { ServicesSection } from "@/sections/services-section";

export default function Home() {
  return (
    <PageLayout>
      <HeroSection />
      <ServicesSection />
      <PortfolioSection limit={4} showViewAll />
      <CtaSection />
    </PageLayout>
  );
}
