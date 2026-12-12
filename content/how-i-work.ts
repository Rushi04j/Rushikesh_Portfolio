export interface ConsultativeStep {
  step: string;
  id: string;
  title: string;
  description: string;
}

export const consultativeSteps: ConsultativeStep[] = [
  {
    step: "01",
    id: "listen-first",
    title: "Listen First",
    description:
      "Understand the team's daily workflow and what's actually slowing them down before mentioning a single product feature.",
  },
  {
    step: "02",
    id: "ask-right-questions",
    title: "Ask the Right Questions",
    description:
      "Uncover existing tools, team skill sets, and what success looks like for them.",
  },
  {
    step: "03",
    id: "show-dont-just-tell",
    title: "Show, Don't Just Tell",
    description:
      "Run a focused product demo tailored specifically to their use case—no generic feature parades.",
  },
  {
    step: "04",
    id: "honest-next-steps",
    title: "Honest Next Steps",
    description:
      "Discuss trade-offs openly, scope a practical Proof of Concept (POC), and follow up with value.",
  },
];
