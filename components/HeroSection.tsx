"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { ArrowRight, MapPin, Globe, Briefcase, FileText } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative pt-32 pb-12 sm:pt-40 sm:pb-16 overflow-hidden bg-grid-pattern"
    >
      {/* Subtle ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[280px] bg-light-accent/10 dark:bg-brand-accent/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-4xl space-y-7"
        >
          {/* Avatar + Badges */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-light-accent dark:border-brand-accent shadow-sm shrink-0">
              <Image
                src={siteConfig.avatarUrl}
                alt="Rushikesh Joshi"
                fill
                sizes="48px"
                className="object-cover object-top"
                priority
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-light-textSecondary dark:text-brand-textSecondary">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-light-border dark:border-brand-border/80 bg-white/90 dark:bg-brand-surface/75 shadow-sm">
                <Briefcase className="w-3.5 h-3.5 text-light-accent dark:text-brand-accent" />
                <span>Solution Consulting &amp; Pre-Sales</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-light-border dark:border-brand-border/80 bg-white/90 dark:bg-brand-surface/75 shadow-sm">
                <MapPin className="w-3.5 h-3.5 text-light-accent dark:text-brand-accent" />
                <span>Bengaluru (Open to Relocation: Hyderabad / Pune)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-light-border dark:border-brand-border/80 bg-white/90 dark:bg-brand-surface/75 shadow-sm">
                <Globe className="w-3.5 h-3.5 text-light-accent dark:text-brand-accent" />
                <span>US Market Experience</span>
              </span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-light-textPrimary dark:text-brand-textPrimary leading-[1.12]">
            Hi, I&apos;m Rushikesh. I bridge the gap between complex tech and the people who use it.
          </h1>

          {/* Subheadline */}
          <p className="max-w-2xl text-base sm:text-xl text-light-textSecondary dark:text-brand-textSecondary leading-relaxed">
            Associate Solution Consultant at{" "}
            <span className="text-light-accent dark:text-brand-accent font-semibold">
              FireFlink
            </span>
            . I spend my days listening to engineering teams, running SaaS product demos, and
            helping businesses solve software testing bottlenecks.
          </p>

          {/* CTA Buttons */}
          <div className="pt-1 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#how-i-work"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-light-accent hover:bg-light-accentHover dark:bg-brand-accent dark:hover:bg-brand-accentHover text-white dark:text-[#10131A] font-semibold text-sm transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
            >
              <span>See How I Work</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-light-border dark:border-brand-border bg-white/90 dark:bg-brand-surface/75 hover:border-light-accent dark:hover:border-brand-accent text-light-textPrimary dark:text-brand-textPrimary text-sm font-medium transition-all duration-200 shadow-sm hover:-translate-y-0.5 active:scale-95"
            >
              <span>Let&apos;s Connect</span>
            </a>

            {siteConfig.resumeUrl && siteConfig.resumeUrl.trim() !== "" && (
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl text-sm font-medium text-light-textSecondary dark:text-brand-textSecondary hover:text-light-accent dark:hover:text-brand-accent transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Resume</span>
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
