import React from "react";
import { AboutSection } from "@/components/sections/about-section";
import { AchievementsSection } from "@/components/sections/achievements-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { ContactSection } from "@/components/sections/contact-section";
import { EducationSection } from "@/components/sections/education-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div className="section-divider" aria-hidden="true" />
      <AboutSection />
      <div className="section-divider" aria-hidden="true" />
      <ProjectsSection />
      <div className="section-divider" aria-hidden="true" />
      <SkillsSection />
      <div className="section-divider" aria-hidden="true" />
      <ExperienceSection />
      <div className="section-divider" aria-hidden="true" />
      <AchievementsSection />
      <div className="section-divider" aria-hidden="true" />
      <EducationSection />
      <div className="section-divider" aria-hidden="true" />
      <CertificationsSection />
      <div className="section-divider" aria-hidden="true" />
      <ContactSection />
    </>
  );
}
