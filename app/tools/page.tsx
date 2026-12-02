import type { Metadata } from "next";
import { ToolCard } from "@/components/ToolCard";
import { Eyebrow, PublicContainer } from "@/components/ui/PublicUi";
import { defaultSocialImage } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { toolCategories, toolCategoryIntros, toolsInCategory, type ToolCategory } from "@/lib/tool-catalog";

export const metadata: Metadata = {
  title: "Free Handwriting, Printable Paper & Classroom Tools",
  description: "Choose a free browser-based tool for handwriting, graph and technical paper, practice sheets, classroom activities, signatures, and creative printables.",
  alternates: { canonical: "/tools" },
  openGraph: {
    title: "Free Handwriting, Printable Paper & Classroom Tools | HandTextGraph",
    description: "Choose a free browser-based tool for handwriting, graph and technical paper, practice sheets, classroom activities, signatures, and creative printables.",
    url: "/tools",
    siteName: siteConfig.name,
    type: "website",
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Handwriting, Printable Paper & Classroom Tools | HandTextGraph",
    description: "Choose a free browser-based tool for handwriting, graph and technical paper, practice sheets, classroom activities, signatures, and creative printables.",
    images: [defaultSocialImage.url],
  },
};

// The catalogue's "/#tool" entry is the converter on the homepage itself
// and "/templates" is the templates hub, not a tool — both are excluded so
// the directory below is exactly the 46 tools in the catalogue (same rule
// as the homepage tools list).
const toolDirectoryExclusions = new Set(["/#tool", "/templates"]);

function toolsForDirectory(category: ToolCategory) {
  return toolsInCategory(category).filter((tool) => !toolDirectoryExclusions.has(tool.href));
}

export default function ToolsPage() {
  return (
    <main>
      <section className="border-b border-platform-border bg-platform-ice">
        <PublicContainer className="py-16 lg:py-20">
          <Eyebrow>Every workspace</Eyebrow>
          <h1 className="mt-4 max-w-4xl font-heading text-4xl font-extrabold tracking-tight text-platform-navy sm:text-5xl">
            Choose the tool that matches the page you need to make.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            There is no dashboard to learn and no account to set up. Open a focused workspace, add your content,
            check the preview, and download the result.
          </p>
        </PublicContainer>
      </section>
      <PublicContainer className="py-16 lg:py-20">
        {toolCategories.map((category, index) => (
          <section id={category.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")} key={category} className={`${index ? "mt-20 " : ""}scroll-mt-28`} aria-labelledby={`tool-category-${index}`}>
            <Eyebrow>{category}</Eyebrow>
            <h2 id={`tool-category-${index}`} className="mt-3 font-heading text-3xl font-bold text-platform-navy">
              {toolCategoryIntros[category]}
            </h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {toolsForDirectory(category).map((tool) => (
                <li key={tool.href} className="h-full">
                  <ToolCard tool={tool} titleAs="h3" />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </PublicContainer>
    </main>
  );
}
