"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import {
  Mail,
  Linkedin,
  Copy,
  Check,
  ExternalLink,
  MessageSquare,
  MapPin,
  Building2,
  Github,
  CheckCircle2,
} from "lucide-react";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2800);
    } catch {
      // Fallback if clipboard API is unavailable
      setCopied(true);
      setTimeout(() => setCopied(false), 2800);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 border-t border-light-border/80 dark:border-brand-border/60 bg-light-surfaceElevated/50 dark:bg-brand-surface/25"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-light-border dark:border-brand-border bg-white dark:bg-brand-surface text-xs font-semibold uppercase tracking-wider text-light-accent dark:text-brand-accent shadow-sm">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-light-textPrimary dark:text-brand-textPrimary leading-tight">
            Let&apos;s Connect
          </h2>

          <p className="text-base sm:text-lg text-light-textSecondary dark:text-brand-textSecondary leading-relaxed">
            Looking for an enthusiastic Solution Consultant or Pre-Sales Associate? Or just want to
            chat about SaaS and product demos? Drop me a message.
          </p>
        </div>

        {/* Primary Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Direct Email */}
          <div className="p-7 sm:p-8 rounded-2xl border border-light-border dark:border-brand-border bg-white dark:bg-brand-surface/90 shadow-card-light dark:shadow-card-dark hover:border-light-accent/60 dark:hover:border-brand-accent/60 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-light-accent/10 dark:bg-brand-accent/10 border border-light-accent/30 dark:border-brand-accent/30 flex items-center justify-center text-light-accent dark:text-brand-accent">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-semibold uppercase px-2.5 py-1 rounded-full bg-light-surfaceElevated dark:bg-brand-surfaceElevated text-light-textMuted dark:text-brand-textMuted border border-light-border dark:border-brand-border/60">
                  Direct Email
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-light-textPrimary dark:text-brand-textPrimary">
                  Email
                </h3>
                <p className="text-sm text-light-textSecondary dark:text-brand-textSecondary mt-1">
                  Send me a note directly. I read every email and reply quickly.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full text-left p-3.5 rounded-xl border border-light-border dark:border-brand-border/80 bg-light-surfaceElevated/70 dark:bg-brand-surfaceElevated/60 hover:border-light-accent dark:hover:border-brand-accent transition-colors flex items-center justify-between gap-2 group"
                title="Click to copy email address"
              >
                <span className="text-sm sm:text-base font-mono font-semibold text-light-textPrimary dark:text-brand-textPrimary break-all">
                  {siteConfig.email}
                </span>
                <Copy className="w-4 h-4 text-light-textMuted dark:text-brand-textMuted group-hover:text-light-accent dark:group-hover:text-brand-accent shrink-0 transition-colors" />
              </button>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-light-accent hover:bg-light-accentHover dark:bg-brand-accent dark:hover:bg-brand-accentHover text-white dark:text-[#10131A] font-bold text-xs sm:text-sm transition-all shadow-sm hover:-translate-y-0.5 active:scale-95"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-light-border dark:border-brand-border hover:border-light-accent dark:hover:border-brand-accent text-light-textPrimary dark:text-brand-textPrimary hover:text-light-accent dark:hover:text-brand-accent text-xs sm:text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Open Mail App</span>
              </a>
            </div>
          </div>

          {/* Card 2: Quick Connect / LinkedIn */}
          <div className="p-7 sm:p-8 rounded-2xl border border-light-border dark:border-brand-border bg-white dark:bg-brand-surface/90 shadow-card-light dark:shadow-card-dark hover:border-[#0A66C2]/60 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-[#0A66C2]/15 border border-[#0A66C2]/30 flex items-center justify-center text-[#0A66C2] dark:text-[#70B5F9]">
                  <Linkedin className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-semibold uppercase px-2.5 py-1 rounded-full bg-light-surfaceElevated dark:bg-brand-surfaceElevated text-light-textMuted dark:text-brand-textMuted border border-light-border dark:border-brand-border/60">
                  LinkedIn
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-light-textPrimary dark:text-brand-textPrimary">
                  Quick Connect
                </h3>
                <p className="text-sm text-light-textSecondary dark:text-brand-textSecondary mt-1">
                  Message me on LinkedIn to set up a quick intro call or chat about roles.
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-light-border dark:border-brand-border/80 bg-light-surfaceElevated/70 dark:bg-brand-surfaceElevated/60">
                <p className="text-sm sm:text-base font-mono font-semibold text-light-textPrimary dark:text-brand-textPrimary break-all">
                  linkedin.com/in/rushikesh-joshi2004
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0A66C2] hover:bg-[#084e96] text-white font-bold text-xs sm:text-sm transition-all shadow-sm hover:-translate-y-0.5 active:scale-95"
              >
                <span>Book a Quick Chat / LinkedIn</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Location & GitHub Quick-Connect Bar */}
        <div className="mt-8 p-5 rounded-2xl border border-light-border dark:border-brand-border/60 bg-white/90 dark:bg-brand-surface/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-light-textSecondary dark:text-brand-textSecondary shadow-sm">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <div className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-light-accent dark:text-brand-accent" />
              <span>Associate Solution Consultant at FireFlink</span>
            </div>
            <span className="hidden sm:inline text-light-border dark:text-brand-border">·</span>
            <div className="flex items-center gap-1.5 font-medium text-light-textPrimary dark:text-brand-textPrimary">
              <MapPin className="w-4 h-4 text-light-accent dark:text-brand-accent shrink-0" />
              <span>Bengaluru, India · Open to Relocation (Hyderabad / Pune)</span>
            </div>
          </div>

          {siteConfig.githubUrl && (
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-light-textMuted dark:text-brand-textMuted hover:text-light-accent dark:hover:text-brand-accent transition-colors font-medium shrink-0"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>

      {/* Animated Toast Notification */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-light-textPrimary dark:bg-brand-surfaceElevated text-white dark:text-brand-textPrimary border border-light-border/20 dark:border-brand-accent/40 shadow-xl text-sm font-medium"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Email copied to clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
