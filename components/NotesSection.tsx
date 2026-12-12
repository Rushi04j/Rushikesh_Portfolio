import React from "react";
import { thinkingNotes } from "@/content/notes";
import { BookOpen } from "lucide-react";

export function NotesSection() {
  return (
    <section
      id="notes"
      className="py-20 sm:py-24 border-t border-brand-border/60 dark:border-brand-border/60 border-light-border/80 bg-brand-surface/25 dark:bg-brand-surface/25 bg-light-surfaceElevated/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-border dark:border-brand-border border-light-border bg-brand-surface dark:bg-brand-surface bg-white text-xs font-semibold uppercase tracking-wider text-brand-accent dark:text-brand-accent text-light-accent mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Notes &amp; Thinking</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary">
            Notes &amp; Thinking
          </h2>
          <p className="mt-3 text-base sm:text-lg text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary leading-relaxed">
            Short takes on product demos, QA tooling choices, and what makes software genuinely
            useful to the people buying it.
          </p>
        </div>

        {/* 3 Clean Readable Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {thinkingNotes.map((note) => (
            <article
              key={note.id}
              className="rounded-2xl border border-brand-border/80 dark:border-brand-border/80 border-light-border bg-brand-surface/80 dark:bg-brand-surface/80 bg-white p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <span className="inline-block text-xs font-mono font-semibold uppercase tracking-wider text-brand-accent">
                  {note.topic}
                </span>

                <h3 className="text-lg sm:text-xl font-bold text-brand-textPrimary dark:text-brand-textPrimary text-light-textPrimary leading-snug">
                  {note.title}
                </h3>

                <p className="text-sm font-medium text-brand-textPrimary/90 dark:text-brand-textPrimary/90 text-light-textPrimary/90 leading-relaxed">
                  {note.hook}
                </p>

                <p className="pt-3 border-t border-brand-border/50 dark:border-brand-border/50 border-light-border text-sm text-brand-textSecondary dark:text-brand-textSecondary text-light-textSecondary leading-relaxed">
                  {note.take}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
