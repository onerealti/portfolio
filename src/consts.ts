import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "Murtaza Ahmed",
  EMAIL: "murtazaofficial@protonmail.com",
  NUM_POSTS_ON_HOMEPAGE: 3,
  NUM_WORKS_ON_HOMEPAGE: 2,
  NUM_PROJECTS_ON_HOMEPAGE: 5,
};

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: "Murtaza Ahmed - Infrastructure Engineer. Cloud and Linux infrastructure, IAM and SSO, CI/CD, databases, backup and recovery.",
};

export const ABOUT: Metadata = {
  TITLE: "About",
  DESCRIPTION: "Infrastructure engineering experience, technical skills, certifications and education.",
};

export const WORK: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "Infrastructure consulting, engineering research and software experience.",
};

export const RESUME: Metadata = {
  TITLE: "Resume",
  DESCRIPTION: "HTML resume and typeset PDF variants compiled from shared content models.",
};

export const BLOG: Metadata = {
  TITLE: "Blog & Research",
  DESCRIPTION: "Technical articles on LLM cluster orchestration, GPU scheduling, and edge AI inference with TensorRT.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "Cloud infrastructure, CI/CD, Linux automation and robotics projects.",
};

export const OPEN_SOURCE: Metadata = {
  TITLE: "Open Source",
  DESCRIPTION: "Contributions to the Linux kernel, database systems, and dev tool ecosystems.",
};

export const SOCIALS: Socials = [
  { 
    NAME: "github",
    HREF: "https://github.com/onerealti"
  },
  { 
    NAME: "linkedin",
    HREF: "https://www.linkedin.com/in/murahmed",
  }
];
