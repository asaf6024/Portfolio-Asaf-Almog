// The agent team shown in the "My Team" section. This is a recorded demo:
// nothing here connects to the real system.
export type AgentId =
  | "me"
  | "dex"
  | "research-lead"
  | "researcher"
  | "writer"
  | "research-reviewer"
  | "home-lead"
  | "coupons"
  | "investments"
  | "expenses"
  | "dev-manager"
  | "claude-code"
  | "reviewer";

export interface Agent {
  id: AgentId;
  name: string;
  model: string;
  role: string;
  color: string;
}

export interface Room {
  name: string;
  agents: Agent[];
}

export const rooms: Room[] = [
  {
    name: "Management",
    agents: [
      { id: "me", name: "Me", model: "Human", role: "Sets the goals, approves the plan and merges the code.", color: "#f59e0b" },
      { id: "dex", name: "Dex", model: "Claude Sonnet", role: "Gets my Telegram messages and routes them to the right team.", color: "#3b82f6" },
    ],
  },
  {
    name: "Development",
    agents: [
      { id: "dev-manager", name: "Dev manager", model: "Claude Sonnet", role: "Turns a request into a plan, and opens a GitHub issue only after I approve it.", color: "#8b5cf6" },
      { id: "claude-code", name: "Claude Code", model: "Claude Sonnet", role: "Builds the feature in the cloud and opens a pull request.", color: "#f97316" },
      { id: "reviewer", name: "Reviewer", model: "Claude Sonnet", role: "Reviews every pull request. Whoever writes the code doesn't review it.", color: "#10b981" },
    ],
  },
  {
    name: "Research",
    agents: [
      { id: "research-lead", name: "Lead", model: "Claude Sonnet", role: "Splits a research question between the team.", color: "#06b6d4" },
      { id: "researcher", name: "Researcher", model: "Claude Haiku", role: "Searches the web and collects sources.", color: "#14b8a6" },
      { id: "writer", name: "Writer", model: "Claude Haiku", role: "Writes up the findings.", color: "#a855f7" },
      { id: "research-reviewer", name: "Checker", model: "Claude Haiku", role: "Checks the write-up before it reaches me.", color: "#22c55e" },
    ],
  },
  {
    name: "Home",
    agents: [
      { id: "home-lead", name: "Lead", model: "Claude Sonnet", role: "Coordinates everyday home tasks.", color: "#ec4899" },
      { id: "coupons", name: "Coupons", model: "Claude Haiku", role: "Looks for deals and coupons.", color: "#eab308" },
      { id: "investments", name: "Investments", model: "Claude Sonnet", role: "Follows market information.", color: "#6366f1" },
      { id: "expenses", name: "Expenses", model: "Local model (Qwen)", role: "Runs on a local model, so the data never leaves home.", color: "#ef4444" },
    ],
  },
];

export interface TaskStep {
  agent: AgentId;
  bubble: string;
  text: string;
  /** The agent pops "Done!" when it finishes. */
  done?: boolean;
}

export const taskSteps: TaskStep[] = [
  { agent: "me", bubble: "Add dark mode 🌙", text: "I send a request on Telegram: add dark mode to my app." },
  { agent: "dex", bubble: "Routing…", text: "Dex reads it and hands it to the development team.", done: true },
  { agent: "dev-manager", bubble: "Planning…", text: "The dev manager writes a plan and waits for my approval.", done: true },
  { agent: "me", bubble: "Approved ✓", text: "I approve the plan. Nothing gets built before that." },
  { agent: "claude-code", bubble: "Building…", text: "Claude Code builds it in the cloud and opens a pull request.", done: true },
  { agent: "reviewer", bubble: "Reviewing…", text: "A separate reviewer checks the pull request.", done: true },
  { agent: "me", bubble: "Merged 🚀", text: "I merge it, and the new version goes live." },
];

export const tools = [
  { name: "Claude Code", use: "My main coding agent: builds features from a GitHub issue and opens the pull request." },
  { name: "Cursor", use: "Everyday editor for AI-assisted coding and refactoring." },
  { name: "Lovable", use: "Turning ideas into working UI prototypes fast." },
  { name: "GitHub Copilot", use: "Pair programming and completions inside the editor." },
  { name: "ChatGPT", use: "Brainstorming, debugging and a second opinion." },
  { name: "Google Gemini", use: "Research and cross-checking answers." },
];

// Each demo step: the letter flies over, the agent works, then reports back.
export const PHASE_MS = { flying: 1100, working: 1200, done: 1100 };
