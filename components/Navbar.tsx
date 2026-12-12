"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import { ThemeToggle } from "./ThemeToggle";
import { Menu, X, ArrowUpRight, MessageSquareCode, Linkedin } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sectionIds = siteConfig.navItems.map((item) => item.href.replace("#", ""));

    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      // If near the bottom of the page, highlight the last section (Contact)
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        setActiveSection(sectionIds[sectionIds.length - 1] || "");
        return;
      }

      if (window.scrollY < 160) {
        setActiveSection("");
        return;
      }

      const scrollPosition = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const sectionId = sectionIds[i];
        const element = document.getElementById(sectionId);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sectionId);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-6xl mx-auto rounded-2xl transition-all duration-300 border ${
          scrolled
            ? "bg-white/85 dark:bg-brand-surface/80 backdrop-blur-md border-light-border/90 dark:border-brand-border/80 shadow-lg dark:shadow-card-dark"
            : "bg-white/65 dark:bg-brand-surface/55 backdrop-blur-md border-light-border/60 dark:border-brand-border/50 shadow-sm"
        }`}
      >
        <div className="px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-3">
          {/* Brand Monogram */}
          <Link
            href="#home"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-lg p-1 shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-light-surfaceElevated dark:bg-brand-bg border border-light-border dark:border-brand-border flex items-center justify-center font-bold text-light-accent dark:text-brand-accent group-hover:border-light-accent dark:group-hover:border-brand-accent transition-colors">
              <span className="text-xs tracking-wider">RJ</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-light-textPrimary dark:text-brand-textPrimary group-hover:text-light-accent dark:group-hover:text-brand-accent transition-colors">
                Rushikesh Joshi
              </span>
              <span className="text-[11px] text-light-textMuted dark:text-brand-textMuted hidden sm:inline">
                Solution Consulting
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with Animated Active Scroll Spy Pill */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Main Navigation"
          >
            {siteConfig.navItems.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`relative px-3 py-1.5 rounded-xl text-xs xl:text-sm font-medium transition-colors ${
                    isActive
                      ? "text-light-accent dark:text-brand-accent"
                      : "text-light-textSecondary dark:text-brand-textSecondary hover:text-light-textPrimary dark:hover:text-brand-textPrimary"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-light-accent/10 dark:bg-brand-accent/15 border border-light-accent/25 dark:border-brand-accent/30 -z-10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Action Items */}
          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle />

            {siteConfig.linkedinUrl && siteConfig.linkedinUrl.trim() !== "" && (
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl border border-light-border dark:border-brand-border bg-white/90 dark:bg-brand-surface/90 flex items-center justify-center hover:border-light-accent dark:hover:border-brand-accent transition-colors shadow-sm"
                aria-label="Rushikesh Joshi on LinkedIn"
                title="Rushikesh Joshi on LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-[#0A66C2] dark:text-[#70B5F9]" />
              </a>
            )}

            {siteConfig.resumeUrl && siteConfig.resumeUrl.trim() !== "" && (
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border border-light-border dark:border-brand-border text-light-textSecondary dark:text-brand-textSecondary hover:text-light-accent dark:hover:text-brand-accent hover:border-light-accent dark:hover:border-brand-accent transition-colors"
              >
                Resume
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-light-accent hover:bg-light-accentHover dark:bg-brand-accent dark:hover:bg-brand-accentHover text-white dark:text-[#10131A] font-semibold transition-all shadow-sm hover:-translate-y-0.5 active:scale-95"
            >
              <MessageSquareCode className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Let&apos;s Talk</span>
              <span className="sm:hidden">Chat</span>
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-xl border border-light-border dark:border-brand-border text-light-textSecondary dark:text-brand-textSecondary hover:text-light-textPrimary dark:hover:text-brand-textPrimary focus:outline-none"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="lg:hidden overflow-hidden border-t border-light-border/80 dark:border-brand-border/70 px-4 pt-2 pb-4 space-y-1"
            >
              {siteConfig.navItems.map((item) => {
                const sectionId = item.href.replace("#", "");
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-light-accent/10 dark:bg-brand-accent/15 text-light-accent dark:text-brand-accent"
                        : "text-light-textSecondary dark:text-brand-textSecondary hover:text-light-accent dark:hover:text-brand-accent hover:bg-light-surfaceElevated dark:hover:bg-brand-surfaceElevated"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              {siteConfig.linkedinUrl && siteConfig.linkedinUrl.trim() !== "" && (
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-[#0A66C2] dark:text-[#70B5F9]"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn Profile</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {siteConfig.resumeUrl && siteConfig.resumeUrl.trim() !== "" && (
                <a
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-light-textSecondary dark:text-brand-textSecondary hover:text-light-accent dark:hover:text-brand-accent"
                >
                  <span>View Resume</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
