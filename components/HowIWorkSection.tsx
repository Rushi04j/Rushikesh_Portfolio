import React from "react";
import { consultativeSteps } from "@/content/how-i-work";
import { Ear, HelpCircle, MonitorPlay, Handshake, Compass } from "lucide-react";

const stepIcons = [Ear, HelpCircle, MonitorPlay, Handshake];

export function HowIWorkSection() {
  return (
    <section
      id="how-i-work"
      className="py-20 sm:py-24 border-t border-brand-border/60 dark:border-brand-border/60 border-light-border/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-border dark:border-brand-border border-light-border bg-brand-surface dark:bg-brand-surface bg-white text-xs font-semibold uppercase tracking-wider text-brand-accent dark:text-brand-accent text-light-accent mb-4">
            <Compass className="w-3.5 h-3.5" />
            <span>My Consultative Approach</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary">
            How I Work
          </h2>
          <p className="mt-3 text-base sm:text-lg text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary leading-relaxed">
            Every good demo starts with a real conversation. Here is the simple 4-step flow I
            follow with every team I speak with.
          </p>
        </div>

        {/* Clean 4-Step Horizontal Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {consultativeSteps.map((item, idx) => {
            const Icon = stepIcons[idx] || Compass;
            return (
              <div
                key={item.id}
                className="relative p-6 rounded-2xl border border-brand-border/80 dark:border-brand-border/80 border-light-border bg-brand-surface/70 dark:bg-brand-surface/70 bg-white shadow-sm hover:border-brand-accent/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-brand-accent/10 border border-brand-accent/30 flex items-center justify-center text-brand-accent">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-brand-accent">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
