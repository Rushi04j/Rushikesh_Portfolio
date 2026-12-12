"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillTiers, SkillItem } from "@/content/skills";
import { Sparkles, Code2, TrendingUp } from "lucide-react";

const tierIcons = [Sparkles, Code2, TrendingUp];

export function SkillsSection() {
  const [selectedSkills, setSelectedSkills] = useState<Record<string, SkillItem>>({
    "daily-strengths": skillTiers[0].items[0],
    "technical-foundation": skillTiers[1].items[0],
    "currently-building": skillTiers[2].items[0],
  });

  const handleSelect = (tierId: string, item: SkillItem) => {
    setSelectedSkills((prev) => ({ ...prev, [tierId]: item }));
  };

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-t border-light-border/80 dark:border-brand-border/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-light-border dark:border-brand-border bg-white dark:bg-brand-surface text-xs font-semibold uppercase tracking-wider text-light-accent dark:text-brand-accent mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Skills &amp; Learning Roadmap</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-light-textPrimary dark:text-brand-textPrimary">
            What I Know &amp; What I&apos;m Building
          </h2>
          <p className="mt-3 text-base sm:text-lg text-light-textSecondary dark:text-brand-textSecondary leading-relaxed">
            An honest snapshot of what I use every day, my technical base, and where I&apos;m
            investing my learning time. Hover or tap any skill to see how I use it on calls.
          </p>
        </div>

        {/* 3 Interactive Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillTiers.map((tier, idx) => {
            const Icon = tierIcons[idx] || Sparkles;
            const activeItem = selectedSkills[tier.id] || tier.items[0];

            return (
              <div
                key={tier.id}
                className="rounded-2xl border border-light-border dark:border-brand-border/80 bg-white dark:bg-brand-surface/85 p-6 sm:p-7 shadow-card-light dark:shadow-card-dark hover:border-light-accent/60 dark:hover:border-brand-accent/60 hover:shadow-card-light-hover dark:hover:shadow-card-dark-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-5">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded-xl bg-light-accent/10 dark:bg-brand-accent/10 border border-light-accent/30 dark:border-brand-accent/30 flex items-center justify-center text-light-accent dark:text-brand-accent shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-mono font-semibold uppercase tracking-wider text-light-accent dark:text-brand-accent">
                        {tier.tierLabel}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-light-textPrimary dark:text-brand-textPrimary">
                      {tier.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-light-textSecondary dark:text-brand-textSecondary leading-relaxed">
                      {tier.description}
                    </p>
                  </div>

                  {/* Interactive Pills */}
                  <div className="flex flex-wrap gap-2">
                    {tier.items.map((item) => {
                      const isActive = activeItem.name === item.name;
                      return (
                        <button
                          key={item.name}
                          type="button"
                          onMouseEnter={() => handleSelect(tier.id, item)}
                          onFocus={() => handleSelect(tier.id, item)}
                          onClick={() => handleSelect(tier.id, item)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                            isActive
                              ? "bg-light-accent/15 dark:bg-brand-accent/15 text-light-accent dark:text-brand-accent border-light-accent/50 dark:border-brand-accent/50 shadow-sm scale-[1.02]"
                              : "bg-light-surfaceElevated dark:bg-brand-surfaceElevated text-light-textPrimary dark:text-brand-textPrimary border-light-border dark:border-brand-border/60 hover:border-light-accent/40 dark:hover:border-brand-accent/40"
                          }`}
                        >
                          {item.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Mini Preview Bar */}
                <div className="pt-4 border-t border-light-border/70 dark:border-brand-border/50">
                  <div className="p-3.5 rounded-xl bg-light-surfaceElevated/80 dark:bg-brand-bg/60 border border-light-border/80 dark:border-brand-border/50 min-h-[76px] flex flex-col justify-center">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeItem.name}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.15 }}
                      >
                        <span className="block text-[11px] font-mono font-semibold text-light-accent dark:text-brand-accent mb-0.5">
                          {activeItem.name}
                        </span>
                        <p className="text-xs text-light-textSecondary dark:text-brand-textSecondary leading-relaxed">
                          {activeItem.applied}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
