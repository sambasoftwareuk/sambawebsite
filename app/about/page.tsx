import { PageLayout } from "@/components/layout/page-layout";
import { AboutSection } from "@/sections/about-section";
import { CtaSection } from "@/sections/cta-section";

export default function AboutPage() {
  return (
    <PageLayout>
      <AboutSection />
      <CtaSection />
    </PageLayout>
  );
}
