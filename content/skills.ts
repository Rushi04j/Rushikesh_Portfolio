export interface SkillTier {
  id: string;
  tierLabel: string;
  title: string;
  description: string;
  items: string[];
}

export const skillTiers: SkillTier[] = [
  {
    id: "daily-strengths",
    tierLabel: "What I Do Every Day",
    title: "Daily Pre-Sales Strengths",
    description: "Where I add value today in live customer calls, product demos, and POCs.",
    items: [
      "Product Demos",
      "Customer Discovery",
      "Active Listening",
      "POC Scoping",
      "Stakeholder Outreach",
      "Value Storytelling",
    ],
  },
  {
    id: "technical-foundation",
    tierLabel: "Technical Foundation",
    title: "Technical Foundation",
    description: "Core engineering and QA fundamentals I rely on during technical discussions.",
    items: [
      "SDLC & QA Testing",
      "REST APIs & JSON",
      "SQL Basics",
      "Core Java (OOP)",
      "HTML/CSS",
      "Git & CI Basics",
    ],
  },
  {
    id: "currently-building",
    tierLabel: "Currently Exploring",
    title: "Currently Building",
    description: "Hands-on areas I'm actively deepening as I grow toward Solution Engineering.",
    items: [
      "Postman API Testing",
      "Playwright Architecture",
      "Webhooks & Jira Integrations",
      "Solution Design",
    ],
  },
];
