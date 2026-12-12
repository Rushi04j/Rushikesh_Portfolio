export interface ConsultativeStep {
  step: string;
  id: string;
  title: string;
  shortDesc: string;
  focus: string;
  sampleQuestion: string;
  goal: string;
}

export const consultativeSteps: ConsultativeStep[] = [
  {
    step: "01",
    id: "listen-first",
    title: "Listen First",
    shortDesc:
      "Understand the team's daily workflow and what's slowing them down before mentioning a product feature.",
    focus:
      "I let the engineering or QA team walk me through their current sprint workflow, release pain points, and where manual work or flaky runs eat up their week.",
    sampleQuestion:
      "Where does your team spend the most frustrating hours before a release goes out?",
    goal: "Earn trust by diagnosing the real bottleneck first, instead of pitching blindly.",
  },
  {
    step: "02",
    id: "ask-right-questions",
    title: "Ask the Right Questions",
    shortDesc:
      "Uncover existing tools, team skill sets, and what success looks like for them.",
    focus:
      "I map out what frameworks they already rely on, who writes and maintains the tests, and what constraints (timeline, CI/CD, team bandwidth) matter most.",
    sampleQuestion:
      "Who handles test maintenance today, and what has to stay intact in your existing stack?",
    goal: "Separate surface-level feature requests from what the team actually needs to succeed.",
  },
  {
    step: "03",
    id: "show-dont-just-tell",
    title: "Show, Don't Just Tell",
    shortDesc:
      "Run a focused product demo tailored specifically to their use case, without generic feature parades.",
    focus:
      "Instead of clicking through twenty tabs, I build the walkthrough around the exact workflows and edge cases we just uncovered in discovery.",
    sampleQuestion:
      "If we test this exact login and checkout flow right now, what would convince your team it saves time?",
    goal: "Make the demo feel like a live answer to their problem rather than a generic sales tour.",
  },
  {
    step: "04",
    id: "honest-next-steps",
    title: "Honest Next Steps",
    shortDesc:
      "Discuss trade-offs openly, scope a practical Proof of Concept (POC), and follow up with value.",
    focus:
      "I talk candidly about setup effort, learning curves, and where a tool may or may not fit, then define clear success criteria for a focused POC.",
    sampleQuestion:
      "What specific outcomes do we need to prove in a POC for this to be worth your team's time?",
    goal: "Leave every call with clear alignment and mutual respect, whether or not we move forward.",
  },
];
