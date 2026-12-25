import { z } from "zod";

export const ProfileSchema = z.object({
  name: z.string(),
  title: z.string(),
  email: z.email(),
  phone: z.string(),
  website: z.url(),
  github: z.url(),
  linkedin: z.url(),
  summary: z.string(),
  certifications: z.array(z.object({
    name: z.string(),
    issuer: z.string(),
    date: z.string(),
    url: z.url(),
  })),
});

export const ExperienceSchema = z.object({
  company: z.string(),
  role: z.string(),
  location: z.string(),
  dateStart: z.string(), // e.g. "2025-06" or "June 2025"
  dateEnd: z.string(),   // e.g. "2025-09" or "Present"
  description: z.string().optional(),
  bullets: z.array(z.string()),
  skills: z.array(z.string()),
  resume: z.boolean().optional().default(true), // show on the PDF resume
  importance: z.number().optional().default(10),
});

export const EducationSchema = z.object({
  institution: z.string(),
  degree: z.string(),
  fieldOfStudy: z.string().optional(),
  location: z.string(),
  dateStart: z.string().optional(),
  dateEnd: z.string(),
  gpa: z.string().optional(),
  details: z.array(z.string()).optional(),
  importance: z.number().optional().default(10),
});

export const ProjectSchema = z.object({
  title: z.string(),
  description: z.string(),
  repoURL: z.url().optional(),
  demoURL: z.url().optional(),
  bigTitle: z.string().optional(), // set with cover to feature on the homepage
  cover: z.string().optional(),
  coverMobile: z.string().optional(),
  coverAlt: z.string().optional(),
  date: z.string(),
  skills: z.array(z.string()),
  bullets: z.array(z.string()),
  resume: z.boolean().optional().default(true), // show on the PDF resume
  importance: z.number().optional().default(10),
  draft: z.boolean().optional().default(false),
});

export const SkillSchema = z.object({
  name: z.string(),
  category: z.string(), // e.g. "Languages", "Systems & Infrastructure", "ML & AI Infrastructure", "Tools"
  resume: z.boolean().optional().default(true), // show on the PDF resume
  importance: z.number().optional().default(10),
});

export const WritingSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.string(), // "YYYY-MM-DD"
  tags: z.array(z.string()),
  draft: z.boolean().optional().default(false),
});

export type Profile = z.infer<typeof ProfileSchema>;
export type Experience = z.infer<typeof ExperienceSchema>;
export type Education = z.infer<typeof EducationSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type Skill = z.infer<typeof SkillSchema>;
export type Writing = z.infer<typeof WritingSchema>;
