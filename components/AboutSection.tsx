"use client";

import React from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Sparkles, CheckCircle, ExternalLink } from "lucide-react";

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 border-t border-brand-border/60 dark:border-brand-border/60 border-light-border/80 bg-brand-surface/25 dark:bg-brand-surface/25 bg-light-surfaceElevated/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-border dark:border-brand-border border-light-border bg-brand-surface dark:bg-brand-surface bg-white text-xs font-semibold uppercase tracking-wider text-brand-accent dark:text-brand-accent text-light-accent mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>My Real Story</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary">
            How listening first led me to solution consulting.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Concise Story Narrative (< 150 words) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl border border-brand-border dark:border-brand-border border-light-border bg-brand-surface/80 dark:bg-brand-surface/80 bg-white shadow-sm space-y-5 text-base sm:text-lg text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary leading-relaxed">
              <p>
                Growing up, friends always came to me to talk things through because I listened
                before jumping in with advice. I didn&apos;t think of it as a career skill back
                then—it turns out that exact habit is what Solution Consulting is all about.
              </p>

              <p>
                During my Computer Science degree at{" "}
                <strong className="text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary font-semibold">
                  Nagpur Institute of Technology
                </strong>
                , I learned how code, databases, and APIs work. I also realized my real strength
                isn&apos;t sitting alone writing backend code—it&apos;s{" "}
                <strong className="text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary font-semibold">
                  understanding customer problems, explaining how technology helps, and connecting
                  the dots.
                </strong>
              </p>

              <p>
                That led me to{" "}
                <strong className="text-brand-accent font-semibold">FireFlink</strong>, where I
                started as an intern and grew into a full-time Associate Solution Consultant. Today,
                I talk with US engineering and QA teams daily, run tailored SaaS demos, and help
                solve real testing bottlenecks.
              </p>
            </div>
          </div>

          {/* Right Column: Clean Profile Photo Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-brand-border dark:border-brand-border border-light-border bg-gradient-to-br from-brand-surface to-brand-surfaceElevated dark:from-brand-surface dark:to-brand-surfaceElevated from-white to-light-surfaceElevated p-6 sm:p-8 text-center shadow-sm">
              <div className="relative w-48 h-48 sm:w-52 sm:h-52 mx-auto mb-5 rounded-2xl overflow-hidden border-2 border-brand-accent/50 shadow-md">
                <Image
                  src={siteConfig.avatarUrl}
                  alt="Rushikesh Joshi presenting on stage"
                  fill
                  sizes="(max-width: 640px) 192px, 208px"
                  className="object-cover object-top"
                  priority
                />
              </div>

              <h3 className="text-xl font-bold text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary">
                Rushikesh Joshi
              </h3>
              <p className="text-sm text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary mt-1">
                Associate Solution Consultant · FireFlink
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-medium">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>US Market Engagements</span>
                </span>

                {siteConfig.linkedinUrl && (
                  <a
                    href={siteConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A66C2]/15 text-[#0A66C2] dark:text-[#70B5F9] border border-[#0A66C2]/30 text-xs font-semibold hover:bg-[#0A66C2]/25 transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
