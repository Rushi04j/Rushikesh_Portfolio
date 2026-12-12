export interface CaseStudyItem {
  id: string;
  title: string;
  category: string;
  situation: string;
  approach: string;
  outcome: string;
}

export const caseStudies: CaseStudyItem[] = [
  {
    id: "ai-vs-cursor",
    title: "Explaining AI vs. Cursor",
    category: "Product Positioning",
    situation:
      "During a call, a prospect mentioned her team already used Cursor AI for coding and wasn't sure why they'd also need AI in a testing platform.",
    approach:
      "Instead of dismissing Cursor, I clarified the difference: Cursor helps developers write application code faster, while our AI handles test generation, element locators, and self-healing regression runs. I walked through how that fit her team's QA workflow.",
    outcome:
      "She saw how both tools complemented each other and booked a tailored product demo for her team.",
  },
  {
    id: "playwright-vs-platform",
    title: "Playwright vs. Dedicated Platform",
    category: "Technical Discovery",
    situation:
      "An engineering team already running Playwright asked why they should even look at a dedicated testing platform.",
    approach:
      "I acknowledged Playwright is a strong framework, then asked where their real bottlenecks were—script maintenance, flaky locators, reporting, or letting manual QA contribute. We focused only on the gaps code alone wasn't solving.",
    outcome:
      "The call shifted from a defensive comparison into an honest discussion about hybrid testing and maintenance effort.",
  },
  {
    id: "relationship-beyond-pitch",
    title: "Relationship Building Beyond the Pitch",
    category: "Long-Term Trust",
    situation:
      "I connected with someone on LinkedIn whose current role didn't fit our product at all—an interaction most sales playbooks would drop immediately.",
    approach:
      "Rather than ending the conversation, I listened to his career goals, stayed in touch occasionally, and shared relevant hiring posts I spotted during my daily research.",
    outcome:
      "Months later, he landed a new role, reached back out to thank me, and became a trusted connection in my network.",
  },
];
