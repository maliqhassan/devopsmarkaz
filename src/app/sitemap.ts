import type { MetadataRoute } from "next";
import { navLinks, projects, site } from "@/lib/site";
import { apps } from "@/lib/apps";

const abs = (path: string) => `${site.url}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages: MetadataRoute.Sitemap = navLinks.map((l) => ({
    url: abs(l.href === "/" ? "" : l.href),
    lastModified,
    changeFrequency: l.href === "/" || l.href === "/projects" || l.href === "/apps" ? "weekly" : "monthly",
    priority: l.href === "/" ? 1 : l.href === "/contact" ? 0.6 : 0.8,
    // Lets Google Images index the project and app screenshots shown on these pages.
    ...(l.href === "/projects" && { images: projects.map((p) => abs(p.image)) }),
    ...(l.href === "/apps" && { images: apps.map((a) => abs(a.icon)) }),
  }));

  const appPages: MetadataRoute.Sitemap = apps.map((a) => ({
    url: abs(`/apps/${a.slug}`),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
    images: [a.icon, ...a.screens].map(abs),
  }));

  return [...pages, ...appPages];
}
