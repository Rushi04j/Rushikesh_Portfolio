import React from "react";
import { skillTiers } from "@/content/skills";
import { Sparkles, Code2, TrendingUp } from "lucide-react";

const tierIcons = [Sparkles, Code2, TrendingUp];

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-t border-brand-border/60 dark:border-brand-border/60 border-light-border/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-border dark:border-brand-border border-light-border bg-brand-surface dark:bg-brand-surface bg-white text-xs font-semibold uppercase tracking-wider text-brand-accent dark:text-brand-accent text-light-accent mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Skills &amp; Learning Roadmap</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary">
            What I Know &amp; What I&apos;m Building
          </h2>
          <p className="mt-3 text-base sm:text-lg text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary leading-relaxed">
            An honest snapshot of what I use every day, my technical base, and where I&apos;m
            investing my learning time.
          </p>
        </div>

        {/* 3 Clean Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillTiers.map((tier, idx) => {
            const Icon = tierIcons[idx] || Sparkles;
            return (
              <div
                key={tier.id}
                className="rounded-2xl border border-brand-border/80 dark:border-brand-border/80 border-light-border bg-brand-surface/80 dark:bg-brand-surface/80 bg-white p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-6"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-xl bg-brand-accent/10 border border-brand-accent/30 flex items-center justify-center text-brand-accent shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-accent">
                      {tier.tierLabel}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary">
                    {tier.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary leading-relaxed">
                    {tier.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-border/50 dark:border-brand-border/50 border-light-border flex flex-wrap gap-2">
                  {tier.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-brand-surfaceElevated dark:bg-brand-surfaceElevated bg-light-surfaceElevated text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary border border-brand-border/60 dark:border-brand-border/60 border-light-border"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
