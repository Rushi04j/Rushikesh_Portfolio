import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ImpactSnapshot } from "@/components/ImpactSnapshot";
import { AboutSection } from "@/components/AboutSection";
import { HowIWorkSection } from "@/components/HowIWorkSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { NotesSection } from "@/components/NotesSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#10131A] text-[#F3F5F7] dark:bg-[#10131A] dark:text-[#F3F5F7] bg-light-bg text-light-textPrimary transition-colors duration-200">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ImpactSnapshot />
        <AboutSection />
        <HowIWorkSection />
        <ExperienceSection />
        <CaseStudiesSection />
        <NotesSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
