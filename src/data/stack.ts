import { PROJECTS, type Project } from "./projects";

type StackGroup = { name: string; items: string[] };

/** Les technos présentes dans un projet deviennent cliquables automatiquement. */
export const STACK: StackGroup[] = [
  {
    name: "Langages",
    items: [
      "Java",
      "JavaScript",
      "TypeScript",
      "Rust",
      "C",
      "Lua",
      "HTML",
      "CSS",
    ],
  },
  {
    name: "Front-end",
    items: [
      "React",
      "Vue.js",
      "AngularJS",
      "Tailwind CSS",
      "Next.js",
      "React Router",
      "Bootstrap",
    ],
  },
  {
    name: "Back-end",
    items: [
      "Spring Boot",
      "Sails.js",
      "Node.js",
      "Express",
      "NestJS",
      "API REST",
    ],
  },
  {
    name: "Bases de données",
    items: ["PostgreSQL", "Waterline", "MongoDB", "Redis", "MySQL"],
  },
  {
    name: "DevOps et outils",
    items: ["Docker", "GitHub Actions", "Git", "Linux", "Windows", "Vite"],
  },
  { name: "Desktop", items: ["Tauri"] },
];

export const DEFAULT_TECH = "Docker";

export function projectsUsing(tech: string): Project[] {
  return PROJECTS.filter((project) => project.stack.includes(tech));
}
