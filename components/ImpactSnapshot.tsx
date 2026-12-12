import React from "react";

const impactStats = [
  {
    value: "20+",
    label: "Product Demos Delivered",
    description: "Leading tailored walkthroughs for US engineering & QA teams",
  },
  {
    value: "4–5",
    label: "Active POCs Supported",
    description: "Guiding prospects from initial discovery to technical evaluation",
  },
  {
    value: "1,000+",
    label: "Tech Leaders Connected",
    description: "Daily outreach and discovery conversations with Engineering Managers & QA Leads",
  },
];

export function ImpactSnapshot() {
  return (
    <section
      aria-label="Impact Snapshot"
      className="pb-16 sm:pb-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-brand-border/60 dark:divide-brand-border/60 divide-light-border rounded-2xl border border-brand-border/80 dark:border-brand-border/80 border-light-border bg-brand-surface/70 dark:bg-brand-surface/70 bg-white shadow-sm">
          {impactStats.map((stat) => (
            <div key={stat.label} className="p-6 sm:p-7 space-y-1.5">
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-accent font-mono">
                {stat.value}
              </div>
              <div className="text-sm sm:text-base font-semibold text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary">
                {stat.label}
              </div>
              <p className="text-xs sm:text-sm text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
