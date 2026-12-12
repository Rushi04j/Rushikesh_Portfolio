"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import { ArrowUp, Mail } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-light-border/80 dark:border-brand-border/60 bg-white/70 dark:bg-brand-surface/40 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-light-border/70 dark:border-brand-border/40">
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="w-9 h-9 rounded-xl bg-light-surfaceElevated dark:bg-brand-surface border border-light-border dark:border-brand-border flex items-center justify-center font-bold text-sm text-light-accent dark:text-brand-accent">
              RJ
            </div>
            <div>
              <p className="text-sm font-bold text-light-textPrimary dark:text-brand-textPrimary">
                Rushikesh Joshi
              </p>
              <p className="text-xs text-light-textMuted dark:text-brand-textMuted">
                Associate Solution Consultant · FireFlink
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-4 text-xs font-medium text-light-textSecondary dark:text-brand-textSecondary">
            {siteConfig.navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-light-accent dark:hover:text-brand-accent transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-light-border dark:border-brand-border text-xs text-light-textSecondary dark:text-brand-textSecondary hover:text-light-accent dark:hover:text-brand-accent hover:border-light-accent dark:hover:border-brand-accent transition-colors"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-light-textMuted dark:text-brand-textMuted">
          <p>© {new Date().getFullYear()} Rushikesh Joshi.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="hover:text-light-accent dark:hover:text-brand-accent transition-colors flex items-center gap-1"
            >
              <Mail className="w-3 h-3" />
              <span>{siteConfig.email}</span>
            </a>
            <span>·</span>
            <span>Bengaluru, India · Open to Relocation (Hyderabad / Pune)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
