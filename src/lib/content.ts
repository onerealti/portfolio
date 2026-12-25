import { getCollection } from "astro:content";

type Ranked = { data: { importance: number } };
const byImportance = (a: Ranked, b: Ranked) => a.data.importance - b.data.importance;

export const getProjects = async () =>
  (await getCollection("projects", ({ data }) => !data.draft)).sort(byImportance);

export const getExperience = async () => (await getCollection("experience")).sort(byImportance);

export const getSkills = async () => (await getCollection("skills")).sort(byImportance);

export const getPosts = async () =>
  (await getCollection("writing", ({ data }) => !data.draft))
    .sort((a, b) => Date.parse(b.data.date) - Date.parse(a.data.date));
