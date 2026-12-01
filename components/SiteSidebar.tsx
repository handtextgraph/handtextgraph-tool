import Link from "next/link";
import { getPublishedGuides } from "@/lib/guides";
import { publicToolCatalog } from "@/lib/tool-catalog";

/**
 * Site-wide sidebar (see the design reference brief, 2026-12-02).
 * Plain headed link lists with dividers — no boxes/cards, per the
 * no-boxes override. Neutral white/grey, blue links only.
 * NOT sticky: it scrolls with the page. The two-column placement
 * (300px sidebar beside the content at >=1024px, stacked below it
 * under 1024px) lives in components/PageWithSidebar.tsx.
 *
 * All entries come from the real registries — nothing invented:
 * popular tools from lib/tool-catalog.ts, latest guides from
 * lib/guides.ts, important links are real site pages.
 */

// The most-used tools, by catalogue href. Names are looked up from
// the catalogue so the sidebar can never drift from it.
const popularToolHrefs = [
  "/#tool",
  "/cursive-text-generator",
  "/signature-generator",
  "/calligraphy-generator",
  "/tools/text-to-handwriting-pdf",
  "/tools/lined-paper-generator",
] as const;

const importantLinks = [
  { href: "/tools", label: "All tools" },
  { href: "/templates", label: "Templates" },
  { href: "/guides", label: "All guides" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

function formatDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

const linkClassName =
  "text-sm font-medium text-blue-700 hover:text-blue-800 hover:underline";

export function SiteSidebar() {
  const popularTools = popularToolHrefs
    .map((href) => publicToolCatalog.find((tool) => tool.href === href))
    .filter((tool): tool is (typeof publicToolCatalog)[number] => Boolean(tool));

  const latestGuides = [...getPublishedGuides()]
    .filter((guide) => guide.datePublished)
    .sort((a, b) => (b.datePublished ?? "").localeCompare(a.datePublished ?? ""))
    .slice(0, 5);

  return (
    <aside aria-label="Sidebar" className="min-w-0 print:hidden">
      <section aria-labelledby="sidebar-popular-heading">
        <h2
          id="sidebar-popular-heading"
          className="font-heading text-base font-bold text-slate-900"
        >
          Popular tools
        </h2>
        <ul className="mt-3 space-y-2.5">
          {popularTools.map((tool) => (
            <li key={tool.href}>
              <Link href={tool.href} className={linkClassName}>
                {tool.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-3">
          <Link href="/tools" className={`${linkClassName} font-bold`}>
            View all tools &rarr;
          </Link>
        </p>
      </section>

      <section
        aria-labelledby="sidebar-latest-heading"
        className="mt-8 border-t border-slate-200 pt-8"
      >
        <h2
          id="sidebar-latest-heading"
          className="font-heading text-base font-bold text-slate-900"
        >
          Latest guides
        </h2>
        <ul className="mt-3 space-y-4">
          {latestGuides.map((guide) => (
            <li key={guide.slug}>
              <Link href={`/guides/${guide.slug}`} className={linkClassName}>
                {guide.title}
              </Link>
              {guide.datePublished ? (
                <p className="mt-0.5 text-xs text-slate-500">
                  {formatDate(guide.datePublished)}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
        <p className="mt-3">
          <Link href="/guides" className={`${linkClassName} font-bold`}>
            View all guides &rarr;
          </Link>
        </p>
      </section>

      <section
        aria-labelledby="sidebar-important-heading"
        className="mt-8 border-t border-slate-200 pt-8"
      >
        <h2
          id="sidebar-important-heading"
          className="font-heading text-base font-bold text-slate-900"
        >
          Important links
        </h2>
        <ul className="mt-3 space-y-2.5">
          {importantLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClassName}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
