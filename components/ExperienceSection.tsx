import React from "react";
import { experiences, educationList } from "@/content/experience";
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle2,
  Building2,
} from "lucide-react";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 border-t border-brand-border/60 dark:border-brand-border/60 border-light-border/80 bg-brand-surface/25 dark:bg-brand-surface/25 bg-light-surfaceElevated/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-border dark:border-brand-border border-light-border bg-brand-surface dark:bg-brand-surface bg-white text-xs font-semibold uppercase tracking-wider text-brand-accent dark:text-brand-accent text-light-accent mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Experience &amp; Education</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary">
            Where I&apos;ve Worked &amp; Learned
          </h2>
          <p className="mt-3 text-base sm:text-lg text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary">
            Customer-facing consulting backed by a Computer Science degree and hands-on technical training.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 sm:before:left-6 before:w-0.5 before:bg-brand-border/60 dark:before:bg-brand-border/60 before:bg-light-border/80">
          {experiences.map((item) => {
            const typeBadgeColors = {
              "full-time":
                "bg-emerald-500/10 text-emerald-500 dark:text-emerald-300 border-emerald-500/30",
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
                {/* Timeline Dot */}
                <div className="absolute left-4 sm:left-6 -translate-x-1/2 top-7 w-3.5 h-3.5 rounded-full bg-brand-surface dark:bg-brand-surface bg-white border-2 border-brand-accent" />

                {/* Card */}
                <div className="p-6 sm:p-7 rounded-2xl border border-brand-border/80 dark:border-brand-border/80 border-light-border bg-brand-surface/80 dark:bg-brand-surface/80 bg-white shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-brand-border/50 dark:border-brand-border/50 border-light-border">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-lg sm:text-xl font-bold text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary">
                          {item.role}
                        </h3>
                        <span
                          className={`text-[11px] px-2.5 py-0.5 rounded-full border font-medium ${typeBadgeColors}`}
                        >
                          {typeBadgeLabel}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-sm font-semibold text-brand-accent">
                        <Building2 className="w-4 h-4" />
                        <span>{item.organization}</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end text-xs text-brand-textMuted dark:text-brand-textMuted text-light-textMuted space-y-1">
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
                    <p className="mt-4 text-sm sm:text-base text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary leading-relaxed">
                      {item.description}
                    </p>
                  )}

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="mt-4 space-y-2.5 text-sm text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary">
                      {item.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.skills && item.skills.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-brand-border/50 dark:border-brand-border/50 border-light-border flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-brand-surfaceElevated dark:bg-brand-surfaceElevated bg-light-surfaceElevated text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary border border-brand-border/50 dark:border-brand-border/50 border-light-border"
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

        {/* Education Strip (Always Visible for Fast Scanning) */}
        <div className="mt-12 pt-10 border-t border-brand-border/60 dark:border-brand-border/60 border-light-border/80">
          <div className="flex items-center gap-2 mb-6">
            <GraduationCap className="w-5 h-5 text-brand-accent" />
            <h3 className="text-xl font-bold text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary">
              Education
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {educationList.map((edu) => (
              <div
                key={edu.id}
                className="p-6 rounded-2xl border border-brand-border/80 dark:border-brand-border/80 border-light-border bg-brand-surface/80 dark:bg-brand-surface/80 bg-white shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-brand-textMuted dark:text-brand-textMuted text-light-textMuted font-mono mb-2">
                    <span>{edu.period || edu.location}</span>
                    <span className="font-bold text-brand-accent">{edu.score}</span>
                  </div>
                  <h4 className="text-base font-bold text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary">
                    {edu.degree}
                  </h4>
                  <p className="text-sm font-medium text-brand-accent mt-1">
                    {edu.institution}
                  </p>
                  {edu.details && (
                    <p className="mt-3 text-xs sm:text-sm text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary leading-relaxed">
                      {edu.details}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
