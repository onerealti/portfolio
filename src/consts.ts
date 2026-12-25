import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "Murtaza Ahmed",
  EMAIL: "murtazaofficial@protonmail.com",
  NUM_POSTS_ON_HOMEPAGE: 3,
  NUM_WORKS_ON_HOMEPAGE: 2,
  NUM_PROJECTS_ON_HOMEPAGE: 4,
};

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: "Murtaza Ahmed - IBM ELM and DOORS Next deployment, cloud infrastructure and single sign-on. IBM certified in DOORS Next v7.x.",
};

export const ABOUT: Metadata = {
  TITLE: "About",
  DESCRIPTION: "IBM ELM and DOORS Next experience, certification, skills and education.",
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
  DESCRIPTION: "IBM ELM deployment on Huawei Cloud, robotics systems integration, and software tools.",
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
