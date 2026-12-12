export interface CaseStudyItem {
  id: string;
  title: string;
  category: string;
  situation: string;
  approach: string;
  outcome: string;
  questionsAsked: string[];
  takeaway: string;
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
    questionsAsked: [
      "How does your QA team currently handle regression suites after developers ship new UI changes?",
      "Who maintains broken locators when sprints move fast?",
    ],
    takeaway:
      "When prospects bring up another AI tool, they aren't rejecting yours. They just want a clear boundary of where each tool helps.",
  },
  {
    id: "playwright-vs-platform",
    title: "Playwright vs. Dedicated Platform",
    category: "Technical Discovery",
    situation:
      "An engineering team already running Playwright asked why they should even look at a dedicated testing platform.",
    approach:
      "I acknowledged Playwright is a strong framework, then asked where their real bottlenecks were (such as script maintenance, flaky locators, reporting, or letting manual QA contribute). We focused only on the gaps code alone wasn't solving.",
    outcome:
      "The call shifted from a defensive comparison into an honest discussion about hybrid testing and maintenance effort.",
    questionsAsked: [
      "Can manual QA testers contribute to automation today without writing TypeScript?",
      "How many hours each sprint go into fixing existing Playwright scripts vs. building new coverage?",
    ],
    takeaway:
      "Respecting a team's existing framework builds instant credibility and quickly surfaces whether a real gap exists.",
  },
  {
    id: "relationship-beyond-pitch",
    title: "Relationship Building Beyond the Pitch",
    category: "Long-Term Trust",
    situation:
      "I connected with someone on LinkedIn whose current role didn't fit our product at all. Most sales playbooks would drop that thread immediately.",
    approach:
      "Rather than ending the conversation, I listened to his career goals, stayed in touch occasionally, and shared relevant hiring posts I spotted during my daily research.",
    outcome:
      "Months later, he landed a new role, reached back out to thank me, and became a trusted connection in my network.",
    questionsAsked: [
      "What kind of roles or teams are you hoping to move into next?",
      "Would it be helpful if I share relevant openings I come across in my daily outreach?",
    ],
    takeaway:
      "Good consulting is built on genuine human helpfulness, not just short-term pipeline.",
  },
];
