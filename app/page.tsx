"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { SplashScreen } from "@/components/ui/splash-screen";
import { Nav } from "@/components/ui/nav";
import { HeroSection } from "@/components/ui/hero-section";
import { AboutSection } from "@/components/ui/about-section";
import { ImpactStrip } from "@/components/ui/impact-strip";
import { ExperienceSection } from "@/components/ui/experience-section";
import { AchievementsSection } from "@/components/ui/achievements-section";
import { SkillsSection } from "@/components/ui/skills-section";
import { EducationSection } from "@/components/ui/education-section";
import { ContactSection } from "@/components/ui/contact-section";

function Divider() {
  return (
    <div className="px-8 max-w-5xl mx-auto">
      <div className="divider-line" />
    </div>
  );
}

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="min-h-screen bg-black text-white">
      <AnimatePresence>
        {showSplash && (
          <SplashScreen key="splash" onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      {!showSplash && (
        <>
          <Nav />
          <main>
            <HeroSection />
            <AboutSection />
            <Divider />
            <ImpactStrip />
            <Divider />
            <ExperienceSection />
            <Divider />
            <AchievementsSection />
            <Divider />
            <SkillsSection />
            <Divider />
            <EducationSection />
            <Divider />
            <ContactSection />
          </main>
        </>
      )}
    </div>
  );
}
