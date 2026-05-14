import { useEffect } from "react";
import { setPageMeta } from "@/lib/seo";
import { HeroSection } from "@/components/home/HeroSection";
import { StatsSection } from "@/components/home/StatsSection";
import { MissionVisionSection } from "@/components/home/MissionVisionSection";
import { AcademicsPreview } from "@/components/home/AcademicsPreview";
import { CampusPreview } from "@/components/home/CampusPreview";
import { AchievementsSection } from "@/components/home/AchievementsSection";
import { EventsPreview } from "@/components/home/EventsPreview";
import { ParentPortalPreview } from "@/components/home/ParentPortalPreview";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CTABanner } from "@/components/home/CTABanner";

export default function HomePage() {
  useEffect(() => {
    setPageMeta({ title: "The Sky Lark School — Shaping Future Global Leaders", description: "The Sky Lark School is a world-class international school in Mumbai offering IB, Cambridge and CBSE programmes. Smart Campus, Parent Portal, 200+ activities, 4,500+ students." });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <StatsSection />
      <MissionVisionSection />
      <AcademicsPreview />
      <CampusPreview />
      <AchievementsSection />
      <EventsPreview />
      <ParentPortalPreview />
      <TestimonialsSection />
      <CTABanner />
    </div>
  );
}
