export interface NoteItem {
  id: string;
  topic: string;
  title: string;
  hook: string;
  take: string;
}

export const thinkingNotes: NoteItem[] = [
  {
    id: "good-demo-starts-early",
    topic: "Pre-Sales & Demos",
    title: "A Good Demo Starts Before You Share Your Screen",
    hook: "Why the first 10 minutes of discovery matter more than clicking through 20 features.",
    take: "Jumping straight into a screen share usually loses the room. Spending the first ten minutes asking what framework a team uses, who writes the tests, and where releases slow down turns a generic tour into a focused walkthrough of the two or three things they actually care about.",
  },
  {
    id: "playwright-vs-platform",
    topic: "QA Tooling",
    title: "Playwright vs. a Dedicated Testing Platform: How Teams Should Decide",
    hook: "Respecting existing code-first setups and knowing when maintenance overhead justifies a new tool.",
    take: "Playwright is fast and developer-friendly, and teams with dedicated SDET bandwidth do great with it. The tipping point usually isn't execution—it's people and maintenance: how many sprint hours go into fixing broken locators, and whether manual QA can contribute without writing TypeScript.",
  },
  {
    id: "useful-ai-in-testing",
    topic: "Practical AI",
    title: "What Makes an AI Feature Actually Useful in Testing?",
    hook: "Looking past buzzwords to what genuinely saves QA teams hours every week.",
    take: "Flashy AI demos on simple sample apps don't hold up in production. What genuinely helps teams is predictable recovery—like self-healing locators that adapt to minor UI changes without breaking a CI build, while still letting engineers review and override any step easily.",
  },
];
