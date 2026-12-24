import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import {
  ProfileSchema,
  ExperienceSchema,
  EducationSchema,
  ProjectSchema,
  SkillSchema,
  WritingSchema,
} from "./lib/schemas";

const markdown = (name: string) => glob({ pattern: "**/*.{md,mdx}", base: `./src/content/${name}` });
const json = (name: string) => glob({ pattern: "**/*.json", base: `./src/content/${name}` });

export const collections = {
  profile: defineCollection({ loader: json("profile"), schema: ProfileSchema }),
  experience: defineCollection({ loader: markdown("experience"), schema: ExperienceSchema }),
  education: defineCollection({ loader: markdown("education"), schema: EducationSchema }),
  projects: defineCollection({ loader: markdown("projects"), schema: ProjectSchema }),
  skills: defineCollection({ loader: json("skills"), schema: SkillSchema }),
  writing: defineCollection({ loader: markdown("writing"), schema: WritingSchema }),
};
