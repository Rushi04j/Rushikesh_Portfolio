export interface SkillItem {
  name: string;
  applied: string;
}

export interface SkillTier {
  id: string;
  tierLabel: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export const skillTiers: SkillTier[] = [
  {
    id: "daily-strengths",
    tierLabel: "What I Do Every Day",
    title: "Daily Pre-Sales Strengths",
    description: "Where I add value today in live customer calls, product demos, and POCs.",
    items: [
      {
        name: "Product Demos",
        applied: "Tailor live SaaS walkthroughs around each prospect's exact testing workflow.",
      },
      {
        name: "Customer Discovery",
        applied: "Uncover team tools, release delays, and bottlenecks before pitching features.",
      },
      {
        name: "Active Listening",
        applied: "Give engineering and QA leads space to explain pain points in their own words.",
      },
      {
        name: "POC Scoping",
        applied: "Define clear evaluation goals and coordinate with internal engineers across 3-month POCs.",
      },
      {
        name: "Stakeholder Outreach",
        applied: "Connect daily with US Engineering Managers, QA Leads, and Directors on LinkedIn and calls.",
      },
      {
        name: "Value Storytelling",
        applied: "Translate automation capabilities into saved sprint hours and fewer production bugs.",
      },
    ],
  },
  {
    id: "technical-foundation",
    tierLabel: "Technical Foundation",
    title: "Technical Foundation",
    description: "Core engineering and QA fundamentals I rely on during technical discussions.",
    items: [
      {
        name: "SDLC & QA Testing",
        applied: "Speak fluently about regression cycles, sprint timelines, and release bottlenecks.",
      },
      {
        name: "REST APIs & JSON",
        applied: "Discuss API payloads, endpoints, and integration flows comfortably with tech leads.",
      },
      {
        name: "SQL Basics",
        applied: "Understand relational tables and how backend test data is structured and verified.",
      },
      {
        name: "Core Java (OOP)",
        applied: "Follow developer code discussions around object-oriented test frameworks and architecture.",
      },
      {
        name: "HTML/CSS",
        applied: "Inspect DOM elements and locators directly when troubleshooting UI test demos.",
      },
      {
        name: "Git & CI Basics",
        applied: "Connect test automation runs to pull requests and CI/CD pipelines during evaluations.",
      },
    ],
  },
  {
    id: "currently-building",
    tierLabel: "Currently Exploring",
    title: "Currently Building",
    description: "Hands-on areas I'm actively deepening as I grow toward Solution Engineering.",
    items: [
      {
        name: "Postman API Testing",
        applied: "Practicing API test assertions and environment workflows to support deeper API demos.",
      },
      {
        name: "Playwright Architecture",
        applied: "Studying code-first test structures so I can compare hybrid setups objectively.",
      },
      {
        name: "Webhooks & Jira Integrations",
        applied: "Exploring how automated test results flow back into engineering issue trackers.",
      },
      {
        name: "Solution Design",
        applied: "Mapping multi-team testing requirements into practical, scalable rollout plans.",
      },
    ],
  },
];
