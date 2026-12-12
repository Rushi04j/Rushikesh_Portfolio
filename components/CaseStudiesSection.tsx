import React from "react";
import { caseStudies } from "@/content/case-studies";
import { FolderGit2, CheckCircle2 } from "lucide-react";

export function CaseStudiesSection() {
  return (
    <section
      id="case-studies"
      className="py-20 sm:py-24 border-t border-brand-border/60 dark:border-brand-border/60 border-light-border/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-border dark:border-brand-border border-light-border bg-brand-surface dark:bg-brand-surface bg-white text-xs font-semibold uppercase tracking-wider text-brand-accent dark:text-brand-accent text-light-accent mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Real Customer Scenarios</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary">
            How I Handle Real Conversations
          </h2>
          <p className="mt-3 text-base sm:text-lg text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary leading-relaxed">
            Three real moments from customer calls and outreach—and how listening first shaped each
            outcome.
          </p>
        </div>

        {/* 3 Clean Scenario Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {caseStudies.map((study) => (
            <div
              key={study.id}
              className="rounded-2xl border border-brand-border/80 dark:border-brand-border/80 border-light-border bg-brand-surface/80 dark:bg-brand-surface/80 bg-white p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-6"
            >
              <div className="space-y-5">
                <div>
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-accent">
                    {study.category}
                  </span>
                  <h3 className="text-xl font-bold text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary mt-1.5">
                    {study.title}
                  </h3>
                </div>

                <div className="space-y-4 text-sm text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary leading-relaxed">
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary mb-1">
                      The Situation
                    </span>
                    <p>{study.situation}</p>
                  </div>

                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary mb-1">
                      How I Approached It
                    </span>
                    <p>{study.approach}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-brand-border/60 dark:border-brand-border/60 border-light-border">
                <span className="block text-xs font-bold uppercase tracking-wider text-emerald-500 dark:text-emerald-400 mb-1.5">
                  The Outcome
                </span>
                <div className="flex items-start gap-2 text-sm font-medium text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0 mt-1" />
                  <span>{study.outcome}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
