"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { thinkingNotes, NoteItem } from "@/content/notes";
import { BookOpen, ArrowRight, X, Lightbulb } from "lucide-react";

export function NotesSection() {
  const [selectedNote, setSelectedNote] = useState<NoteItem | null>(null);

  useEffect(() => {
    if (!selectedNote) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedNote(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedNote]);

  return (
    <section
      id="notes"
      className="py-20 sm:py-24 border-t border-light-border/80 dark:border-brand-border/60 bg-light-surfaceElevated/50 dark:bg-brand-surface/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-light-border dark:border-brand-border bg-white dark:bg-brand-surface text-xs font-semibold uppercase tracking-wider text-light-accent dark:text-brand-accent mb-4 shadow-sm">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Notes &amp; Thinking</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-light-textPrimary dark:text-brand-textPrimary">
            Notes &amp; Thinking
          </h2>
          <p className="mt-3 text-base sm:text-lg text-light-textSecondary dark:text-brand-textSecondary leading-relaxed">
            Short takes on product demos, QA tooling choices, and what makes software genuinely
            useful to the people buying it.
          </p>
        </div>

        {/* 3 Clean Interactive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {thinkingNotes.map((note) => (
            <article
              key={note.id}
              onClick={() => setSelectedNote(note)}
              className="group cursor-pointer rounded-2xl border border-light-border dark:border-brand-border/80 bg-white dark:bg-brand-surface/85 p-6 sm:p-7 shadow-card-light dark:shadow-card-dark hover:border-light-accent/60 dark:hover:border-brand-accent/60 hover:shadow-card-light-hover dark:hover:shadow-card-dark-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <span className="inline-block text-xs font-mono font-semibold uppercase tracking-wider text-light-accent dark:text-brand-accent">
                  {note.topic}
                </span>

                <h3 className="text-lg sm:text-xl font-bold text-light-textPrimary dark:text-brand-textPrimary leading-snug group-hover:text-light-accent dark:group-hover:text-brand-accent transition-colors">
                  {note.title}
                </h3>

                <p className="text-sm font-medium text-light-textPrimary/85 dark:text-brand-textPrimary/90 leading-relaxed">
                  {note.hook}
                </p>

                <p className="pt-3 border-t border-light-border/70 dark:border-brand-border/50 text-sm text-light-textSecondary dark:text-brand-textSecondary leading-relaxed line-clamp-3">
                  {note.take}
                </p>
              </div>

              <div className="flex justify-end pt-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-accent dark:text-brand-accent">
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Reader Modal */}
        <AnimatePresence>
          {selectedNote && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
              onClick={() => setSelectedNote(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
                className="max-w-xl w-full max-h-[88vh] overflow-y-auto rounded-2xl border border-light-border dark:border-brand-border bg-white dark:bg-brand-surface p-6 sm:p-8 shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="note-modal-title"
              >
                <button
                  type="button"
                  onClick={() => setSelectedNote(null)}
                  className="absolute top-5 right-5 p-2 rounded-xl border border-light-border dark:border-brand-border text-light-textSecondary dark:text-brand-textSecondary hover:text-light-accent dark:hover:text-brand-accent hover:border-light-accent dark:hover:border-brand-accent transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="pr-10">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-light-accent dark:text-brand-accent">
                    {selectedNote.topic}
                  </span>
                  <h3
                    id="note-modal-title"
                    className="text-2xl font-extrabold text-light-textPrimary dark:text-brand-textPrimary mt-1 leading-snug"
                  >
                    {selectedNote.title}
                  </h3>
                </div>

                <div className="mt-5 space-y-4 text-sm sm:text-base text-light-textSecondary dark:text-brand-textSecondary leading-relaxed">
                  <p className="font-medium text-light-textPrimary dark:text-brand-textPrimary">
                    {selectedNote.hook}
                  </p>
                  <p>{selectedNote.take}</p>

                  <div className="p-4 rounded-xl bg-light-accent/10 dark:bg-brand-accent/10 border border-light-accent/30 dark:border-brand-accent/30 flex items-start gap-2.5">
                    <Lightbulb className="w-4 h-4 text-light-accent dark:text-brand-accent shrink-0 mt-1" />
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-light-accent dark:text-brand-accent mb-0.5">
                        Key Takeaway
                      </span>
                      <p className="text-sm font-medium text-light-textPrimary dark:text-brand-textPrimary italic">
                        &ldquo;{selectedNote.keyTakeaway}&rdquo;
                      </p>
                    </div>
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
