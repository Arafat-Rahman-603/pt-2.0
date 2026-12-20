/**
 * Single source of truth for every piece of copy / data on the site.
 * Edit `src/data/portfolio.json` — components never hard-code content.
 */
import data from "@/data/portfolio.json";

export const site = data.site;
export const socials = data.socials;
export const navigation = data.navigation;
export const footer = data.footer;

/** Returns the data object for a page (e.g. "home") with live computed counts. */
export function getPage(name) {
  const page = data.pages[name];
  if (!page) throw new Error(`Unknown page "${name}" in portfolio.json`);

  if (name === "home") {
    const projectCount = page.projects.items.length;
    const categoryCount = page.skills.categories.length;
    const techCount = new Set(page.skills.categories.flatMap((c) => c.skills)).size;
    const featuredCount = Math.min(page.projects.featuredCount ?? projectCount, projectCount);

    return {
      ...page,
      hero: {
        ...page.hero,
        stats: [
          { value: projectCount, suffix: "", label: "Projects Built" },
          { value: categoryCount, suffix: "", label: "Skill Categories" },
          { value: techCount, suffix: "", label: "Technologies" },
        ],
      },
      about: {
        ...page.about,
        stats: [
          { value: projectCount, suffix: "", label: "Projects Built" },
          { value: categoryCount, suffix: "", label: "Skill Categories" },
          { value: techCount, suffix: "", label: "Technologies" },
          { value: featuredCount, suffix: "", label: "Featured Builds" },
        ],
      },
    };
  }

  return page;
}

export default data;
