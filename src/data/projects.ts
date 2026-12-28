export type ProjectLink = {
  label: string;
  href: string;
  kind: "source" | "live" | "download";
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  year: string;
  role: string;
  description: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  /** Source code is not public. */
  isPrivate?: boolean;
  featured?: boolean;
  accent: { from: string; to: string };
};

export const projects: Project[] = [
  {
    slug: "topo",
    name: "Topo",
    tagline: "Agentic development environment for desktop and mobile",
    year: "2026",
    role: "Creator & maintainer",
    description:
      "Open-source desktop app (macOS, Windows, Linux) plus a companion mobile app to run fleets of coding agents such as Claude Code and Codex on local or remote machines. Built on top of the open-source Orca project and extended with bots you can ping from Slack or your phone.",
    highlights: [
      "Isolated git worktrees per task with live diffs, terminals and an embedded browser",
      "Remote runtimes and mobile pairing through a push gateway deployed on Fly.io",
      "Automated nightly upstream sync and multi-platform release pipeline",
    ],
    stack: ["Electron", "React 19", "TypeScript", "Vite", "Node.js", "Fly.io"],
    links: [
      { label: "Source", href: "https://github.com/brandonhsz/Topoductor", kind: "source" },
      { label: "Download", href: "https://github.com/brandonhsz/Topoductor/releases/latest", kind: "download" },
    ],
    featured: true,
    accent: { from: "#22d3ee", to: "#a855f7" },
  },
  {
    slug: "checalo",
    name: "Chécalo",
    tagline: "Workforce time tracking for Mexico's 2027 labor reform",
    year: "2026",
    role: "Full-stack developer",
    description:
      "SaaS for the new mandatory electronic work-hour registry (LFT art. 132 fr. XXXIV). Employees clock in from a kiosk or their phone, and HR gets overtime alerts and compliance reports.",
    highlights: [
      "Rules engine per legal year for work hours and overtime, covered by tests",
      "Tamper-evident hash chain for every clock-in record",
      "REST API and a remote MCP server so AI assistants can query attendance",
    ],
    stack: ["Next.js 16", "Astro", "Drizzle ORM", "Turso / libSQL", "MCP", "pnpm monorepo"],
    links: [],
    isPrivate: true,
    accent: { from: "#34d399", to: "#0ea5e9" },
  },
  {
    slug: "novel-reader",
    name: "Novel Reader",
    tagline: "Installable reading app with on-device AI",
    year: "2026",
    role: "Full-stack developer",
    description:
      "Progressive web app (with an iOS build) for reading web novels, with gesture-driven navigation, passwordless sign-in and an LLM that runs entirely in the browser.",
    highlights: [
      "In-browser inference with WebLLM, no server-side model calls",
      "Passkey authentication with WebAuthn",
      "Edge-friendly SQLite storage with Drizzle and libSQL",
    ],
    stack: ["Next.js", "TypeScript", "WebLLM", "WebAuthn", "Drizzle ORM", "Radix UI"],
    links: [{ label: "Live demo", href: "https://novel-reader-pwa.vercel.app", kind: "live" }],
    isPrivate: true,
    accent: { from: "#f472b6", to: "#8b5cf6" },
  },
];
