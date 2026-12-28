import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa";
import {
  SiCloudflare,
  SiDocker,
  SiElectron,
  SiGo,
  SiGraphql,
  SiJavascript,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRust,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export type Skill = {
  name: string;
  Icon: IconType;
  color: string;
};

export const skills: Skill[] = [
  { name: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
  { name: "JavaScript", Icon: SiJavascript, color: "#f7df1e" },
  { name: "React", Icon: SiReact, color: "#61dafb" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#ffffff" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#5fa04e" },
  { name: "NestJS", Icon: SiNestjs, color: "#e0234e" },
  { name: "Electron", Icon: SiElectron, color: "#9feaf9" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38bdf8" },
  { name: "Rust", Icon: SiRust, color: "#f74c00" },
  { name: "Go", Icon: SiGo, color: "#00add8" },
  { name: "Python", Icon: SiPython, color: "#3776ab" },
  { name: "GraphQL", Icon: SiGraphql, color: "#e10098" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169e1" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47a248" },
  { name: "Docker", Icon: SiDocker, color: "#2496ed" },
  { name: "AWS", Icon: FaAws, color: "#ff9900" },
  { name: "Cloudflare", Icon: SiCloudflare, color: "#f38020" },
];
