"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { caseStudies, CaseStudyItem } from "@/content/case-studies";
import {
  FolderGit2,
  CheckCircle2,
  ArrowRight,
  X,
  HelpCircle,
  Lightbulb,
} from "lucide-react";

export function CaseStudiesSection() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudyItem | null>(null);

  useEffect(() => {
    if (!selectedStudy) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedStudy(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedStudy]);

  return (
    <section
      id="case-studies"
      className="py-20 sm:py-24 border-t border-light-border/80 dark:border-brand-border/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-light-border dark:border-brand-border bg-white dark:bg-brand-surface text-xs font-semibold uppercase tracking-wider text-light-accent dark:text-brand-accent mb-4 shadow-sm">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Real Customer Scenarios</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-light-textPrimary dark:text-brand-textPrimary">
            How I Handle Real Conversations
          </h2>
          <p className="mt-3 text-base sm:text-lg text-light-textSecondary dark:text-brand-textSecondary leading-relaxed">
            Three real moments from customer calls and outreach, and how listening first shaped each
            outcome.
          </p>
        </div>

        {/* 3 Clean Scenario Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {caseStudies.map((study) => (
            <div
              key={study.id}
              onClick={() => setSelectedStudy(study)}
              className="group cursor-pointer rounded-2xl border border-light-border dark:border-brand-border/80 bg-white dark:bg-brand-surface/85 p-6 sm:p-7 shadow-card-light dark:shadow-card-dark hover:border-light-accent/60 dark:hover:border-brand-accent/60 hover:shadow-card-light-hover dark:hover:shadow-card-dark-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-light-accent dark:text-brand-accent">
                    {study.category}
                  </span>
                  <h3 className="text-xl font-bold text-light-textPrimary dark:text-brand-textPrimary mt-1.5 group-hover:text-light-accent dark:group-hover:text-brand-accent transition-colors">
                    {study.title}
                  </h3>
                </div>

                <div className="space-y-3.5 text-sm text-light-textSecondary dark:text-brand-textSecondary leading-relaxed">
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-light-textPrimary dark:text-brand-textPrimary mb-1">
                      The Situation
                    </span>
                    <p>{study.situation}</p>
                  </div>

                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-light-textPrimary dark:text-brand-textPrimary mb-1">
                      How I Approached It
                    </span>
                    <p className="line-clamp-3">{study.approach}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-light-border/70 dark:border-brand-border/60 space-y-3">
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                    The Outcome
                  </span>
                  <div className="flex items-start gap-2 text-sm font-medium text-light-textPrimary dark:text-brand-textPrimary leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                    <span>{study.outcome}</span>
                  </div>
                </div>

                <div className="pt-1 flex justify-end">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-accent dark:text-brand-accent">
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Modal Preview */}
        <AnimatePresence>
          {selectedStudy && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
              onClick={() => setSelectedStudy(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
                className="max-w-2xl w-full max-h-[88vh] overflow-y-auto rounded-2xl border border-light-border dark:border-brand-border bg-white dark:bg-brand-surface p-6 sm:p-8 shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="case-study-modal-title"
              >
                <button
                  type="button"
                  onClick={() => setSelectedStudy(null)}
                  className="absolute top-5 right-5 p-2 rounded-xl border border-light-border dark:border-brand-border text-light-textSecondary dark:text-brand-textSecondary hover:text-light-accent dark:hover:text-brand-accent hover:border-light-accent dark:hover:border-brand-accent transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="pr-10">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-light-accent dark:text-brand-accent">
                    {selectedStudy.category}
                  </span>
                  <h3
                    id="case-study-modal-title"
                    className="text-2xl font-extrabold text-light-textPrimary dark:text-brand-textPrimary mt-1"
                  >
                    {selectedStudy.title}
                  </h3>
                </div>

                <div className="mt-6 space-y-5 text-sm sm:text-base text-light-textSecondary dark:text-brand-textSecondary leading-relaxed">
                  <div className="p-4 rounded-xl bg-light-surfaceElevated/80 dark:bg-brand-surfaceElevated/70 border border-light-border dark:border-brand-border/60">
                    <span className="block text-xs font-bold uppercase tracking-wider text-light-textPrimary dark:text-brand-textPrimary mb-1">
                      The Situation
                    </span>
                    <p>{selectedStudy.situation}</p>
                  </div>

                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-light-textPrimary dark:text-brand-textPrimary mb-1">
                      How I Approached It
                    </span>
                    <p>{selectedStudy.approach}</p>
                  </div>

                  <div className="p-4 rounded-xl border border-light-border dark:border-brand-border/60 bg-light-bg/70 dark:bg-brand-bg/50">
                    <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-light-accent dark:text-brand-accent mb-2">
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>Questions That Helped Move Forward</span>
                    </span>
                    <ul className="space-y-2 text-sm">
                      {selectedStudy.questionsAsked.map((q, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-light-accent dark:text-brand-accent font-bold">
                            &bull;
                          </span>
                          <span>&ldquo;{q}&rdquo;</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                    <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>The Outcome</span>
                    </span>
                    <p className="text-sm font-semibold text-light-textPrimary dark:text-brand-textPrimary">
                      {selectedStudy.outcome}
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5 pt-1 text-sm">
                    <Lightbulb className="w-4 h-4 text-light-accent dark:text-brand-accent shrink-0 mt-1" />
                    <p className="italic text-light-textPrimary dark:text-brand-textPrimary">
                      {selectedStudy.takeaway}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
