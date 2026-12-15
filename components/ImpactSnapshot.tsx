"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Compass, Presentation } from "lucide-react";

interface ImpactPillar {
  id: string;
  label: string;
  description: string;
  icon?: "demos" | "pocs";
  metric?: {
    target: number;
    suffix?: string;
    finalDisplay: string;
  };
}

const impactPillars: ImpactPillar[] = [
  {
    id: "demos",
    icon: "demos",
    label: "End-to-End SaaS Demos",
    description:
      "Leading tailored discovery and live product walkthroughs for US QA and engineering teams",
  },
  {
    id: "pocs",
    icon: "pocs",
    label: "Full-Cycle POC Ownership",
    description:
      "Guiding prospective teams from initial pain-point discovery through technical evaluation",
  },
  {
    id: "leaders",
    metric: {
      target: 1000,
      suffix: "+",
      finalDisplay: "1,000+",
    },
    label: "Tech Leaders Connected",
    description:
      "Building direct relationships with Engineering Managers, QA Leads, and Directors",
  },
];

function AnimatedMetricValue({
  target,
  suffix = "",
  finalDisplay,
  shouldAnimate,
}: {
  target: number;
  suffix?: string;
  finalDisplay: string;
  shouldAnimate: boolean;
}) {
  const [display, setDisplay] = useState(finalDisplay);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!shouldAnimate || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setDisplay(finalDisplay);
      return;
    }

    const duration = 1100;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.round(eased * target);

      if (progress < 1) {
        setDisplay(`${currentVal.toLocaleString("en-US")}${suffix}`);
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(finalDisplay);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [shouldAnimate, target, suffix, finalDisplay]);

  return <span>{display}</span>;
}

export function ImpactSnapshot() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.35 });

  return (
    <section aria-label="Impact Snapshot" className="pb-16 sm:pb-20">
      <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {impactPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: idx * 0.08, ease: "easeOut" }}
              className="group p-6 sm:p-7 rounded-2xl border border-light-border dark:border-brand-border/80 bg-white dark:bg-brand-surface/75 shadow-card-light dark:shadow-card-dark hover:border-light-accent/60 dark:hover:border-brand-accent/60 hover:shadow-card-light-hover dark:hover:shadow-card-dark-hover hover:-translate-y-1 transition-all duration-300"
            >
              <div className="min-h-[44px] flex items-center">
                {pillar.metric ? (
                  <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-light-accent dark:text-brand-accent font-mono leading-none">
                    <AnimatedMetricValue
                      target={pillar.metric.target}
                      suffix={pillar.metric.suffix}
                      finalDisplay={pillar.metric.finalDisplay}
                      shouldAnimate={isInView}
                    />
                  </div>
                ) : (
                  <div className="w-11 h-11 rounded-xl bg-light-accent/10 dark:bg-brand-accent/10 border border-light-accent/20 dark:border-brand-accent/20 flex items-center justify-center text-light-accent dark:text-brand-accent">
                    {pillar.icon === "demos" ? (
                      <Presentation className="w-5 h-5" />
                    ) : (
                      <Compass className="w-5 h-5" />
                    )}
                  </div>
                )}
              </div>
              <div className="mt-3 text-base sm:text-lg font-bold text-light-textPrimary dark:text-brand-textPrimary">
                {pillar.label}
              </div>
              <p className="mt-1.5 text-sm text-light-textSecondary dark:text-brand-textSecondary leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
