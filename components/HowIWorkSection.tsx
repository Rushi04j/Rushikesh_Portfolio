"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { consultativeSteps } from "@/content/how-i-work";
import {
  Ear,
  HelpCircle,
  MonitorPlay,
  Handshake,
  Compass,
  ArrowRight,
  ArrowLeft,
  Target,
  MessageCircleQuestion,
} from "lucide-react";

const stepIcons = [Ear, HelpCircle, MonitorPlay, Handshake];

export function HowIWorkSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = consultativeSteps[activeIndex];
  const ActiveIcon = stepIcons[activeIndex] || Compass;
  const progressPercent = ((activeIndex + 1) / consultativeSteps.length) * 100;

  return (
    <section
      id="how-i-work"
      className="py-20 sm:py-24 border-t border-light-border/80 dark:border-brand-border/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-light-border dark:border-brand-border bg-white dark:bg-brand-surface text-xs font-semibold uppercase tracking-wider text-light-accent dark:text-brand-accent mb-4 shadow-sm">
            <Compass className="w-3.5 h-3.5" />
            <span>My Consultative Approach</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-light-textPrimary dark:text-brand-textPrimary">
            How I Work
          </h2>
          <p className="mt-3 text-base sm:text-lg text-light-textSecondary dark:text-brand-textSecondary leading-relaxed">
            Every good demo starts with a real conversation. Click or hover through the four steps I
            follow with every team.
          </p>
        </div>

        {/* Interactive Stepper Tabs + Progress Bar */}
        <div className="space-y-6">
          <div>
            {/* 4 Step Tabs */}
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
              role="tablist"
              aria-label="Consultative Approach Steps"
            >
              {consultativeSteps.map((item, idx) => {
                const Icon = stepIcons[idx] || Compass;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`group relative text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                      isActive
                        ? "border-light-accent dark:border-brand-accent bg-white dark:bg-brand-surface shadow-card-light-hover dark:shadow-card-dark-hover -translate-y-0.5"
                        : "border-light-border dark:border-brand-border/70 bg-white/70 dark:bg-brand-surface/50 hover:border-light-accent/50 dark:hover:border-brand-accent/50 hover:bg-white dark:hover:bg-brand-surface/80"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-colors ${
                          isActive
                            ? "bg-light-accent dark:bg-brand-accent text-white dark:text-[#10131A] border-transparent"
                            : "bg-light-surfaceElevated dark:bg-brand-surfaceElevated text-light-accent dark:text-brand-accent border-light-border dark:border-brand-border/60"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span
                        className={`text-xs font-mono font-bold transition-colors ${
                          isActive
                            ? "text-light-accent dark:text-brand-accent"
                            : "text-light-textMuted dark:text-brand-textMuted"
                        }`}
                      >
                        {item.step}
                      </span>
                    </div>

                    <h3
                      className={`text-base font-bold transition-colors ${
                        isActive
                          ? "text-light-textPrimary dark:text-brand-textPrimary"
                          : "text-light-textSecondary dark:text-brand-textSecondary group-hover:text-light-textPrimary dark:group-hover:text-brand-textPrimary"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-light-textMuted dark:text-brand-textMuted line-clamp-2 leading-relaxed">
                      {item.shortDesc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Subtle Progress Bar */}
            <div className="mt-4 h-1.5 w-full rounded-full bg-light-surfaceElevated dark:bg-brand-surfaceElevated overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-light-accent dark:bg-brand-accent"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
              />
            </div>
          </div>

          {/* Active Step Detail Card */}
          <div className="rounded-2xl border border-light-border dark:border-brand-border bg-white dark:bg-brand-surface/85 shadow-card-light dark:shadow-card-dark p-6 sm:p-8 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start"
              >
                {/* Left: Step Focus & Goal */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-light-accent/10 dark:bg-brand-accent/15 border border-light-accent/30 dark:border-brand-accent/30 flex items-center justify-center text-light-accent dark:text-brand-accent shrink-0">
                      <ActiveIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-semibold uppercase tracking-wider text-light-accent dark:text-brand-accent">
                        Step {activeStep.step} of 04
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-light-textPrimary dark:text-brand-textPrimary">
                        {activeStep.title}
                      </h3>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-light-textMuted dark:text-brand-textMuted mb-1.5">
                      What I Focus On
                    </h4>
                    <p className="text-sm sm:text-base text-light-textSecondary dark:text-brand-textSecondary leading-relaxed">
                      {activeStep.focus}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-light-surfaceElevated/80 dark:bg-brand-surfaceElevated/70 border border-light-border dark:border-brand-border/60 flex items-start gap-3">
                    <Target className="w-4 h-4 text-light-accent dark:text-brand-accent shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-light-accent dark:text-brand-accent block mb-0.5">
                        Goal of This Step
                      </span>
                      <p className="text-sm font-medium text-light-textPrimary dark:text-brand-textPrimary leading-relaxed">
                        {activeStep.goal}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Sample Question & Step Controls */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-5 p-5 sm:p-6 rounded-xl border border-light-border dark:border-brand-border/70 bg-light-bg/70 dark:bg-brand-bg/50">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-light-accent dark:text-brand-accent">
                      <MessageCircleQuestion className="w-4 h-4" />
                      <span>Sample Question I Ask</span>
                    </div>
                    <blockquote className="text-sm sm:text-base font-medium italic text-light-textPrimary dark:text-brand-textPrimary leading-relaxed">
                      &ldquo;{activeStep.sampleQuestion}&rdquo;
                    </blockquote>
                  </div>

                  <div className="pt-4 border-t border-light-border dark:border-brand-border/60 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) =>
                          prev === 0 ? consultativeSteps.length - 1 : prev - 1
                        )
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-textSecondary dark:text-brand-textSecondary hover:text-light-accent dark:hover:text-brand-accent transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Previous</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => (prev + 1) % consultativeSteps.length)
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-accent dark:text-brand-accent hover:underline"
                    >
                      <span>
                        {activeIndex < consultativeSteps.length - 1
                          ? `Next: ${consultativeSteps[activeIndex + 1].title}`
                          : "Back to Step 01"}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
