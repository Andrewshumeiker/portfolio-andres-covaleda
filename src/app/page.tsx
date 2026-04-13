"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/animated-background";
import SkillsSection from "@/components/sections/skills";
import ExperienceSection from "@/components/sections/experience";
import ProjectsSection from "@/components/sections/projects";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";
import { TechSpotlightProvider } from "@/components/tech-spotlight-context";

function MainPage() {
  return (
    <TechSpotlightProvider>
      <SmoothScroll>
        <AnimatedBackground />
        <main
          className={cn(
            "canvas-overlay-mode bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.18),_transparent_32%),linear-gradient(180deg,_rgba(250,245,255,0.98),_rgba(245,243,255,0.96))] dark:bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.24),_transparent_28%),linear-gradient(180deg,_rgba(36,12,60,0.94),_rgba(17,24,39,0.98))]"
          )}
        >
          <HeroSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <ContactSection />
        </main>
      </SmoothScroll>
    </TechSpotlightProvider>
  );
}

export default MainPage;
