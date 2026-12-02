import Link from "next/link";
import type { ReactNode } from "react";
import type { PublicToolCatalogItem, ToolCategory } from "@/lib/tool-catalog";

// ToolCard — the shared card for the tools directory (see
// blog-card-conventions-2026-12-02.md, section B).
//
// Anatomy, top to bottom: category icon (40px tile) -> linked title ->
// one-line catalogue description -> "Open tool ->" text link.
// No image, no date, no category label inside the card — the category is
// the section heading above the group. The card is never one big link:
// the title and the CTA are separate links to the same tool URL.

function HandwritingIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-6 w-6">
      <path d="M20 4 L28 15 L20 30 L12 15 Z" />
      <circle cx="20" cy="15" r="1.6" fill="currentColor" stroke="none" />
      <path d="M20 18.5 V 25" />
      <path d="M7 35 C 12 32.5, 16 36.5, 20 34.5 S 29 32.5, 33 34.5" />
    </svg>
  );
}

function PaperIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-6 w-6">
      <rect x="9" y="4" width="22" height="32" rx="2" />
      <path d="M14.5 4 V 36" />
      <path d="M18 11 H 27" />
      <path d="M18 17 H 27" />
      <path d="M18 23 H 27" />
      <path d="M18 29 H 24" />
    </svg>
  );
}

function ClassroomIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-6 w-6">
      <rect x="7" y="7" width="26" height="26" rx="2" />
      <path d="M15.7 7 V 33" />
      <path d="M24.3 7 V 33" />
      <path d="M7 15.7 H 33" />
      <path d="M7 24.3 H 33" />
      <rect x="15.7" y="15.7" width="8.6" height="8.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CreativeIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-6 w-6">
      <path d="M20 4 L22.8 17.2 L36 20 L22.8 22.8 L20 36 L17.2 22.8 L4 20 L17.2 17.2 Z" />
      <circle cx="31" cy="8" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

// One original line icon per category, drawn in the site scheme (black line
// on white, inside a 40px tile). No emoji, no lifted images. Every tool has
// a category, so the monogram-tile fallback is never needed here.
const categoryIcons: Record<ToolCategory, ReactNode> = {
  Handwriting: <HandwritingIcon />,
  "Printable paper": <PaperIcon />,
  "Practice and classroom": <ClassroomIcon />,
  "Personal and creative": <CreativeIcon />,
};

export function ToolCategoryIcon({ category }: { category: ToolCategory }) {
  return (
    <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-lg border border-platform-border bg-platform-ice text-platform-navy">
      {categoryIcons[category]}
    </span>
  );
}

export function ToolCard({
  tool,
  titleAs = "h4",
}: {
  tool: PublicToolCatalogItem;
  // Heading level follows the page: h3 under the /tools h2 category
  // headings, h4 under the homepage h3 category headings.
  titleAs?: "h3" | "h4";
}) {
  const TitleTag = titleAs;
  return (
    <article className="flex h-full flex-col rounded-xl border border-platform-border bg-white p-5 shadow-sm transition-shadow hover:shadow-card">
      <ToolCategoryIcon category={tool.category} />
      <TitleTag className="mt-4 font-heading text-lg font-bold leading-snug text-platform-navy">
        <Link href={tool.href} className="hover:text-brand-blue hover:underline">
          {tool.name}
        </Link>
      </TitleTag>
      <p className="mt-2 flex-1 leading-7 text-[#4B5563] line-clamp-2">{tool.description}</p>
      <p className="mt-4">
        <Link href={tool.href} className="font-bold text-brand-blue hover:underline">
          Open tool <span aria-hidden="true">&rarr;</span>
        </Link>
      </p>
    </article>
  );
}
