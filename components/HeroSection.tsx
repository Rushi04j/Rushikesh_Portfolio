"use client";

import React from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { ArrowRight, MapPin, Globe, Briefcase, FileText } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative pt-28 pb-12 sm:pt-36 sm:pb-16 overflow-hidden bg-grid-pattern"
    >
      {/* Subtle ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[280px] bg-brand-accent/10 dark:bg-brand-accent/10 bg-light-accent/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl space-y-7">
          {/* Avatar + Tags/Badges */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-brand-accent shadow-sm shrink-0">
              <Image
                src={siteConfig.avatarUrl}
                alt="Rushikesh Joshi"
                fill
                sizes="44px"
                className="object-cover object-top"
                priority
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-border/80 dark:border-brand-border/80 border-light-border bg-brand-surface/70 dark:bg-brand-surface/70 bg-white/90">
                <Briefcase className="w-3.5 h-3.5 text-brand-accent" />
                <span>Solution Consulting &amp; Pre-Sales</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-border/80 dark:border-brand-border/80 border-light-border bg-brand-surface/70 dark:bg-brand-surface/70 bg-white/90">
                <MapPin className="w-3.5 h-3.5 text-brand-accent" />
                <span>Bengaluru (Open to Relocation: Hyderabad / Pune)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-border/80 dark:border-brand-border/80 border-light-border bg-brand-surface/70 dark:bg-brand-surface/70 bg-white/90">
                <Globe className="w-3.5 h-3.5 text-brand-accent" />
                <span>US Market Experience</span>
              </span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary leading-[1.12]">
            Hi, I&apos;m Rushikesh. I bridge the gap between complex tech and the people who use it.
          </h1>

          {/* Subheadline */}
          <p className="max-w-2xl text-base sm:text-xl text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary leading-relaxed">
            Associate Solution Consultant at{" "}
            <span className="text-brand-accent font-semibold">FireFlink</span>. I spend my days
            listening to engineering teams, running SaaS product demos, and helping businesses solve
            software testing bottlenecks.
          </p>

          {/* CTA Buttons */}
          <div className="pt-1 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#how-i-work"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-accent hover:bg-brand-accentHover text-[#10131A] font-semibold text-sm transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              <span>See How I Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-brand-border dark:border-brand-border border-light-border bg-brand-surface/70 dark:bg-brand-surface/70 bg-white hover:border-brand-accent text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary text-sm font-medium transition-all"
            >
              <span>Let&apos;s Connect</span>
            </a>

            {siteConfig.resumeUrl && siteConfig.resumeUrl.trim() !== "" && (
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl text-sm font-medium text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary hover:text-brand-accent transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Resume</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
