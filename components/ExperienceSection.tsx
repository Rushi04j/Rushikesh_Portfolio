"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experiences, educationList } from "@/content/experience";
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle2,
  Building2,
} from "lucide-react";

type FilterOption = "all" | "work" | "education";

const filterTabs: { id: FilterOption; label: string }[] = [
  { id: "all", label: "All" },
  { id: "work", label: "Consulting & Work" },
  { id: "education", label: "Education & Training" },
];

export function ExperienceSection() {
  const [filter, setFilter] = useState<FilterOption>("all");

  const visibleExperiences = experiences.filter((item) => {
    if (filter === "all") return true;
    if (filter === "work") return item.type === "full-time" || item.type === "internship";
    return item.type === "training";
  });

  const showEducation = filter === "all" || filter === "education";

  return (
    <section
      id="experience"
      className="py-20 sm:py-24 border-t border-light-border/80 dark:border-brand-border/60 bg-light-surfaceElevated/50 dark:bg-brand-surface/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Segmented Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-light-border dark:border-brand-border bg-white dark:bg-brand-surface text-xs font-semibold uppercase tracking-wider text-light-accent dark:text-brand-accent mb-4 shadow-sm">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Experience &amp; Education</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-light-textPrimary dark:text-brand-textPrimary">
              Where I&apos;ve Worked &amp; Learned
            </h2>
            <p className="mt-3 text-base sm:text-lg text-light-textSecondary dark:text-brand-textSecondary">
              Customer-facing consulting backed by a Computer Science degree and hands-on technical
              training.
            </p>
          </div>

          {/* Segmented Toggle Switch */}
          <div
            className="inline-flex flex-wrap p-1 rounded-xl border border-light-border dark:border-brand-border bg-white dark:bg-brand-surface shadow-sm self-start"
            role="tablist"
            aria-label="Filter experience and education"
          >
            {filterTabs.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                    isSelected
                      ? "text-white dark:text-[#10131A]"
                      : "text-light-textSecondary dark:text-brand-textSecondary hover:text-light-textPrimary dark:hover:text-brand-textPrimary"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="experienceFilterPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-light-accent dark:bg-brand-accent shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {visibleExperiences.length > 0 && (
              <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 sm:before:left-6 before:w-0.5 before:bg-light-border dark:before:bg-brand-border/60">
                {visibleExperiences.map((item) => {
                  const typeBadgeColors = {
                    "full-time":
                      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/30",
                    internship:
                      "bg-teal-500/10 text-teal-600 dark:text-teal-300 border-teal-500/30",
                    training:
                      "bg-sky-500/10 text-sky-600 dark:text-sky-300 border-sky-500/30",
                  }[item.type];

                  const typeBadgeLabel = {
                    "full-time": "Full-Time",
                    internship: "Internship",
                    training: "Training",
                  }[item.type];

                  return (
                    <div key={item.id} className="relative pl-10 sm:pl-16 group">
                      <div className="absolute left-4 sm:left-6 -translate-x-1/2 top-7 w-3.5 h-3.5 rounded-full bg-white dark:bg-brand-surface border-2 border-light-accent dark:border-brand-accent group-hover:scale-125 transition-transform" />

                      <div className="p-6 sm:p-7 rounded-2xl border border-light-border dark:border-brand-border/80 bg-white dark:bg-brand-surface/85 shadow-card-light dark:shadow-card-dark hover:border-light-accent/60 dark:hover:border-brand-accent/60 hover:shadow-card-light-hover dark:hover:shadow-card-dark-hover hover:-translate-y-1 transition-all duration-300">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-light-border/70 dark:border-brand-border/50">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <h3 className="text-lg sm:text-xl font-bold text-light-textPrimary dark:text-brand-textPrimary">
                                {item.role}
                              </h3>
                              <span
                                className={`text-[11px] px-2.5 py-0.5 rounded-full border font-medium ${typeBadgeColors}`}
                              >
                                {typeBadgeLabel}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5 text-sm font-semibold text-light-accent dark:text-brand-accent">
                              <Building2 className="w-4 h-4" />
                              <span>{item.organization}</span>
                            </div>
                          </div>

                          <div className="flex flex-col sm:items-end text-xs text-light-textMuted dark:text-brand-textMuted space-y-1">
                            <div className="flex items-center gap-1.5 font-mono">
                              <Calendar className="w-3.5 h-3.5" />
                              <span>{item.period}</span>
                            </div>
                            {item.location && (
                              <div className="flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5" />
                                <span>{item.location}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {item.description && (
                          <p className="mt-4 text-sm sm:text-base text-light-textSecondary dark:text-brand-textSecondary leading-relaxed">
                            {item.description}
                          </p>
                        )}

                        {item.highlights && item.highlights.length > 0 && (
                          <ul className="mt-4 space-y-2.5 text-sm text-light-textSecondary dark:text-brand-textSecondary">
                            {item.highlights.map((h, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <CheckCircle2 className="w-4 h-4 text-light-accent dark:text-brand-accent shrink-0 mt-0.5" />
                                <span className="leading-relaxed">{h}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {item.skills && item.skills.length > 0 && (
                          <div className="mt-5 pt-4 border-t border-light-border/70 dark:border-brand-border/50 flex flex-wrap gap-2">
                            {item.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-light-surfaceElevated dark:bg-brand-surfaceElevated text-light-textSecondary dark:text-brand-textSecondary border border-light-border dark:border-brand-border/50"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Education Strip */}
            {showEducation && (
              <div
                className={`${
                  visibleExperiences.length > 0
                    ? "mt-12 pt-10 border-t border-light-border/80 dark:border-brand-border/60"
                    : ""
                }`}
              >
                <div className="flex items-center gap-2 mb-6">
                  <GraduationCap className="w-5 h-5 text-light-accent dark:text-brand-accent" />
                  <h3 className="text-xl font-bold text-light-textPrimary dark:text-brand-textPrimary">
                    Education
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {educationList.map((edu) => (
                    <div
                      key={edu.id}
                      className="p-6 rounded-2xl border border-light-border dark:border-brand-border/80 bg-white dark:bg-brand-surface/85 shadow-card-light dark:shadow-card-dark hover:border-light-accent/60 dark:hover:border-brand-accent/60 hover:shadow-card-light-hover dark:hover:shadow-card-dark-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-light-textMuted dark:text-brand-textMuted font-mono mb-2">
                          <span>{edu.period || edu.location}</span>
                          <span className="font-bold text-light-accent dark:text-brand-accent">
                            {edu.score}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-light-textPrimary dark:text-brand-textPrimary">
                          {edu.degree}
                        </h4>
                        <p className="text-sm font-medium text-light-accent dark:text-brand-accent mt-1">
                          {edu.institution}
                        </p>
                        {edu.details && (
                          <p className="mt-3 text-xs sm:text-sm text-light-textSecondary dark:text-brand-textSecondary leading-relaxed">
                            {edu.details}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
