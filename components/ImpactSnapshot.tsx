"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatConfig {
  id: string;
  target: number;
  suffix?: string;
  rangePrefix?: string;
  finalDisplay: string;
  label: string;
  description: string;
}

const impactStats: StatConfig[] = [
  {
    id: "demos",
    target: 20,
    suffix: "+",
    finalDisplay: "20+",
    label: "Product Demos Delivered",
    description: "Leading tailored walkthroughs for US engineering & QA teams",
  },
  {
    id: "pocs",
    target: 5,
    rangePrefix: "4–",
    finalDisplay: "4–5",
    label: "Active POCs Supported",
    description: "Guiding prospects from initial discovery to technical evaluation",
  },
  {
    id: "leaders",
    target: 1000,
    suffix: "+",
    finalDisplay: "1,000+",
    label: "Tech Leaders Connected",
    description: "Daily outreach and discovery conversations with Engineering Managers & QA Leads",
  },
];

function AnimatedStatValue({
  stat,
  shouldAnimate,
}: {
  stat: StatConfig;
  shouldAnimate: boolean;
}) {
  const [display, setDisplay] = useState(stat.finalDisplay);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!shouldAnimate || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setDisplay(stat.finalDisplay);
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
      const currentVal = Math.round(eased * stat.target);

      if (progress < 1) {
        if (stat.rangePrefix) {
          setDisplay(`${Math.max(1, Math.min(4, currentVal))}–${Math.max(1, currentVal)}`);
        } else {
          setDisplay(`${currentVal.toLocaleString("en-US")}${stat.suffix ?? ""}`);
        }
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(stat.finalDisplay);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [shouldAnimate, stat]);

  return <span>{display}</span>;
}

export function ImpactSnapshot() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.35 });

  return (
    <section aria-label="Impact Snapshot" className="pb-16 sm:pb-20">
      <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {impactStats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: idx * 0.08, ease: "easeOut" }}
              className="group p-6 sm:p-7 rounded-2xl border border-light-border dark:border-brand-border/80 bg-white dark:bg-brand-surface/75 shadow-card-light dark:shadow-card-dark hover:border-light-accent/60 dark:hover:border-brand-accent/60 hover:shadow-card-light-hover dark:hover:shadow-card-dark-hover hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-light-accent dark:text-brand-accent font-mono">
                <AnimatedStatValue stat={stat} shouldAnimate={isInView} />
              </div>
              <div className="mt-2 text-base font-bold text-light-textPrimary dark:text-brand-textPrimary">
                {stat.label}
              </div>
              <p className="mt-1 text-sm text-light-textSecondary dark:text-brand-textSecondary leading-relaxed">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
