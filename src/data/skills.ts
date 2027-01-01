import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa";
import {
  SiClaude,
  SiCloudflare,
  SiCss,
  SiDocker,
  SiElectron,
  SiExpress,
  SiFastapi,
  SiGo,
  SiGraphql,
  SiHtml5,
  SiHuggingface,
  SiJavascript,
  SiKubernetes,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedux,
  SiRust,
  SiSvelte,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";

export type Skill = {
  name: string;
  Icon: IconType;
  color: string;
};

export const skills: Skill[] = [
  // Languages
  { name: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
  { name: "JavaScript", Icon: SiJavascript, color: "#f7df1e" },
  { name: "Python", Icon: SiPython, color: "#3776ab" },
  { name: "Go", Icon: SiGo, color: "#00add8" },
  { name: "Rust", Icon: SiRust, color: "#f74c00" },
  { name: "HTML5", Icon: SiHtml5, color: "#e34f26" },
  { name: "CSS3", Icon: SiCss, color: "#1572b6" },
  // Frontend & mobile
  { name: "React", Icon: SiReact, color: "#61dafb" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#ffffff" },
  { name: "Redux", Icon: SiRedux, color: "#764abc" },
  { name: "Svelte", Icon: SiSvelte, color: "#ff3e00" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38bdf8" },
  { name: "React Native", Icon: TbBrandReactNative, color: "#61dafb" },
  { name: "Electron", Icon: SiElectron, color: "#9feaf9" },
  // Backend
  { name: "Node.js", Icon: SiNodedotjs, color: "#5fa04e" },
  { name: "Express.js", Icon: SiExpress, color: "#ffffff" },
  { name: "NestJS", Icon: SiNestjs, color: "#e0234e" },
  { name: "FastAPI", Icon: SiFastapi, color: "#009688" },
  { name: "GraphQL", Icon: SiGraphql, color: "#e10098" },
  // AI
  { name: "Claude", Icon: SiClaude, color: "#d97757" },
  { name: "Hugging Face", Icon: SiHuggingface, color: "#ffd21e" },
  // Data & cloud
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169e1" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47a248" },
  { name: "Docker", Icon: SiDocker, color: "#2496ed" },
  { name: "Kubernetes", Icon: SiKubernetes, color: "#326ce5" },
  { name: "AWS", Icon: FaAws, color: "#ff9900" },
  { name: "Cloudflare", Icon: SiCloudflare, color: "#f38020" },
];

export const aiConcepts = ["LLMs", "AI Agents", "Agentic Workflows", "RAG"];
