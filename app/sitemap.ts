import type { MetadataRoute } from "next";
import { publicContentList } from "@/lib/cms/public";
import { getPublishedGuides } from "@/lib/guides";
import { paperGeneratorSlugs } from "@/lib/paper-generators";
import { curatedTemplatePages } from "@/lib/template-library";
import { siteConfig } from "@/lib/site-config";

const siteUrl = siteConfig.origin;

// lastModified below is each page's real last content-change date, grounded in
// git log of the files behind the URL (page file + its content/data modules).
// Pure styling/className-only commits and site-wide chrome (layout, header,
// sidebar, footer) are excluded: they change every page identically and are
// not per-page content changes. Pages changed by the Dec 2026 freshness build
// (homepage, the 7 thin tool pages, the 10 curated template leaves) are
// dated 2026-12-03.
const staticRoutes = [
  { path: "", changeFrequency: "weekly", priority: 1, lastModified: "2026-12-03" },
  { path: "/tools", changeFrequency: "weekly", priority: 0.9, lastModified: "2026-12-02" },
  { path: "/tools/lined-paper-handwriting", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-28" },
  { path: "/tools/graph-paper-handwriting", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-28" },
  { path: "/tools/handwritten-notes", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-28" },
  { path: "/tools/text-to-handwriting-pdf", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-28" },
  { path: "/tools/word-to-handwriting", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-28" },
  { path: "/tools/handwriting-worksheet-generator", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-28" },
  { path: "/cursive-text-generator", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-15" },
  { path: "/sentence-scramble-generator", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-15" },
  { path: "/word-search-maker", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-15" },
  { path: "/signature-generator", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-15" },
  { path: "/word-scramble-generator", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-15" },
  { path: "/assignment-maker", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-15" },
  { path: "/invitation-maker", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-15" },
  { path: "/number-grid-generator", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-12-03" },
  { path: "/printable-number-charts", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-15" },
  { path: "/blank-number-chart", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-03" },
  { path: "/missing-numbers-chart", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-11-15" },
  { path: "/number-chart-120", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-03" },
  { path: "/sudoku-generator", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-15" },
  { path: "/blank-table-generator", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-12-03" },
  { path: "/virtual-graph-paper", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-12-03" },
  { path: "/pixel-art-generator", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-15" },
  { path: "/block-poster-maker", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-12-03" },
  { path: "/multi-page-image-poster-generator", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-12-03" },
  { path: "/calligraphy-generator", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-28" },
  { path: "/fancy-text-generator", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-28" },
  { path: "/handwriting-font", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-13" },
  { path: "/printable-worksheets", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-15" },
  { path: "/handwriting-to-text", changeFrequency: "monthly", priority: 0.9, lastModified: "2026-11-15" },
  { path: "/about", changeFrequency: "monthly", priority: 0.6, lastModified: "2026-12-03" },
  { path: "/author/anwar-fakhri", changeFrequency: "monthly", priority: 0.7, lastModified: "2026-12-03" },
  { path: "/templates", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-11-16" },
  { path: "/guides", changeFrequency: "weekly", priority: 0.8, lastModified: "2026-12-02" },
  { path: "/contact", changeFrequency: "monthly", priority: 0.6, lastModified: "2026-12-03" },
  { path: "/responsible-use", changeFrequency: "yearly", priority: 0.5, lastModified: "2026-12-02" },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.4, lastModified: "2026-12-03" },
  { path: "/terms", changeFrequency: "yearly", priority: 0.4, lastModified: "2026-12-02" },
] satisfies Array<{
  path: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
  lastModified: string;
}>;

// Paper generators: last content change per generator definition in
// lib/paper-generators.ts. Fourteen changed last in 2026-11-15 (audit fix #4,
// titles/descriptions); three changed in 2026-11-16 (audit fix #5, related
// links swapped to music-staff-paper).
const paperGeneratorLastModified: Record<string, string> = {
  "graph-paper-generator": "2026-11-16",
  "lined-paper-generator": "2026-11-16",
  "handwriting-practice-paper": "2026-11-16",
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = staticRoutes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: new Date(route.lastModified),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
  const guidePages = getPublishedGuides().map((guide) => ({
    url: `${siteUrl}/guides/${guide.slug}`,
    lastModified: new Date(guide.dateModified ?? guide.datePublished ?? "2026-11-10"),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  const paperGenerators = paperGeneratorSlugs.map((slug) => ({ url: `${siteUrl}/tools/${slug}`, lastModified: new Date(paperGeneratorLastModified[slug] ?? "2026-11-15"), changeFrequency: "monthly" as const, priority: 0.85 }));
  const templateDetails = curatedTemplatePages.map((page) => ({ url: `${siteUrl}/templates/${page.family}/${page.slug}`, lastModified: new Date("2026-12-03"), changeFrequency: "monthly" as const, priority: 0.8 }));

  const cmsContent = [...await publicContentList("PAGE")]
    .filter((entry) => entry.include_in_sitemap && !entry.robots_noindex)
    .map((entry) => ({
      url: `${siteUrl}/${entry.slug}`,
      lastModified: entry.updated_at,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));
  const seen = new Set(cmsContent.map((entry) => entry.url));
  return [...staticPages.filter((entry) => !seen.has(entry.url)), ...guidePages.filter((entry) => !seen.has(entry.url)), ...paperGenerators.filter((entry) => !seen.has(entry.url)), ...templateDetails.filter((entry) => !seen.has(entry.url)), ...cmsContent];
}
