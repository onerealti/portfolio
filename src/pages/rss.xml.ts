import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITE_NAME } from "@consts";

type Context = {
  site: string
}

export async function GET(context: Context) {
  const writing = (await getCollection("writing"))
    .filter(post => !post.data.draft);

  const projects = (await getCollection("projects"))
    .filter(project => !project.data.draft);

  const items = [...writing, ...projects]
    .sort((a, b) => new Date(b.data.date).valueOf() - new Date(a.data.date).valueOf());

  return rss({
    title: SITE_NAME,
    description: "Projects and technical articles by Murtaza Ahmed.",
    site: context.site,
    items: items.map((item) => ({
      title: item.data.title,
      description: item.data.description,
      pubDate: new Date(item.data.date),
      link: `/${item.collection === "writing" ? "blog" : item.collection}/${item.id}/`,
    })),
  });
}
