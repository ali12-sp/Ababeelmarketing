import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import StatsBar from "@/components/sections/StatsBar";
import ProjectCards from "@/components/sections/ProjectCards";
import WhyChooseSection from "@/components/sections/WhyChooseSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CTABanner from "@/components/sections/CTABanner";
import PageWrapper from "@/components/layout/PageWrapper";

export const metadata: Metadata = {
  title: "Ababeel Marketing & Developers | Premium Real Estate Pakistan",
};

export default function HomePage() {
  return (
    <PageWrapper>
      <HeroSection />
      <StatsBar />
      <ProjectCards />
      <WhyChooseSection />
      <TestimonialsSection />
      <CTABanner />
    </PageWrapper>
  );
}
