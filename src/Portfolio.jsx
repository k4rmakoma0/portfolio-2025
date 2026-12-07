import React from "react";
import HeroSection from "./components/portfolio/HeroSection";
import AboutSection from "./components/portfolio/AboutSection";
import ExperienceSection from "./components/portfolio/ExperienceSection";
import ProjectsSection from "./components/portfolio/ProjectsSection";
import ContactSection from "./components/portfolio/ContactSection";

export default function PortfolioPage() {
  return (
    <div className="w-full pt-10 sm:pt-16 pb-8 space-y-24 sm:space-y-32">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
}
