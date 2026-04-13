import projects from "@/data/projects";
import { Skill } from "@/data/constants";

const normalize = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]/g, "");

const skillAliases: Record<string, string[]> = {
  js: ["javascript", "js"],
  ts: ["typescript", "ts"],
  react: ["react", "reactjs"],
  nextjs: ["nextjs", "next"],
  nestjs: ["nestjs", "nest"],
  nodejs: ["nodejs", "node"],
  tailwind: ["tailwind", "tailwindcss"],
  mongodb: ["mongodb", "mongo"],
  postgres: ["postgres", "postgresql"],
  vue: ["vue", "vuejs"],
  express: ["express"],
  firebase: ["firebase"],
  docker: ["docker"],
  swagger: ["swagger", "openapi"],
  postman: ["postman"],
  jest: ["jest"],
  n8n: ["n8n"],
  ubuntu: ["ubuntu", "linux"],
  vercel: ["vercel"],
  spline: ["spline"],
  ruby: ["ruby", "rubyonrails", "rails"],
};

export function getProjectsForSkill(skill: Skill) {
  const aliases = new Set([
    normalize(skill.label),
    normalize(skill.name),
    ...(skillAliases[skill.name] ?? []).map(normalize),
  ]);

  return projects.filter((project) => {
    const labels = [...project.skills.frontend, ...project.skills.backend].map(
      (item) => normalize(item.title)
    );

    return labels.some((label) => aliases.has(label));
  });
}
