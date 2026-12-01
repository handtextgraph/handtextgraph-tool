import Image from "next/image";
import Link from "next/link";
import { siteAuthor } from "@/lib/author";
import { defaultSocialImage } from "@/lib/seo";

export const metadata = {
  title: "About HandTextGraph and Its Free Tools",
  description:
    "Learn who runs HandTextGraph, why it was built, and what its free browser tools do — handwriting, printable paper, worksheets and puzzles, made in the browser.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About HandTextGraph and Its Free Tools",
    description:
      "Learn who runs HandTextGraph, why it was built, and what its free browser tools do — handwriting, printable paper, worksheets and puzzles, made in the browser.",
    url: "/about",
    type: "website",
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "About HandTextGraph and Its Free Tools",
    description:
      "Learn who runs HandTextGraph, why it was built, and what its free browser tools do — handwriting, printable paper, worksheets and puzzles, made in the browser.",
    images: [defaultSocialImage.url],
  },
};

const capabilities = [
  "Creates handwritten-style pages from pasted or typed text using 10 handwriting styles",
  "Lets you choose lined, blank, or graph paper before exporting",
  "Includes controls for spacing, margins, page layout, ink color, and preview quality",
  "Exports finished pages as PDF, PNG, or JPG, including all pages at once as a ZIP file",
  "Runs in your browser, so typed text is not uploaded or stored on a server",
];

const useCases = [
  "Notes and drafts",
  "Worksheet samples",
  "Journal pages",
  "Printable practice sheets",
  "Quote cards",
  "Creative and design mockups",
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">About HandTextGraph</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
        A small tool for making typed notes feel like real handwritten pages
      </h1>
      <p className="mt-4 text-sm text-slate-500">Last updated: December 2, 2026.</p>
      <p className="mt-6 text-lg leading-8 text-slate-600">
        HandTextGraph started from a small, specific frustration: typing notes is fast, but a lot of everyday
        situations still call for something that looks handwritten, such as a worksheet sample, journal page,
        printable practice sheet, or quote card.
      </p>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Why this site exists</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Writing pages out by hand every time can be slow. Basic font-swap tools can also feel limited because
          they often ignore the parts that make a page readable: paper style, margins, spacing, line height, and
          ink.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          This site does one thing: it turns typed text into a full handwritten-style page. You can preview the
          page, adjust the layout, and download the result when it looks right.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Who is behind this</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-[140px,1fr] sm:items-start">
          <Image
            src={siteAuthor.imagePath}
            alt="Anwar Malik, founder and editor of HandTextGraph"
            width={640}
            height={960}
            sizes="140px"
            className="h-48 w-36 rounded-3xl object-cover object-top"
          />
          <div className="space-y-4 text-lg leading-8 text-slate-600">
            <p>
              HandTextGraph is built and maintained by{" "}
              <strong className="text-slate-950">Anwar Malik</strong> as a small, independently run project.
              Anwar develops the converter and writes and edits its practical guides.
            </p>
            <p>
              The site is a text-to-handwriting converter and a collection of handwriting tools: printable paper
              generators, handwriting practice sheets, worksheets, puzzles, and creative tools for teachers,
              students, and anyone who wants a handwritten look without writing every page out by hand.
            </p>
            <p>
              The product is shaped around practical improvements to the editor, export options, page controls,
              and responsible-use guidance, while keeping the workflow simple enough to use without signing up.
            </p>
            <p className="text-base font-semibold">
              <Link href={siteAuthor.profilePath} rel="author" className="text-slate-950 underline">
                Read Anwar&apos;s author profile
              </Link>
              {" · "}
              <a
                href={siteAuthor.pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-950 underline"
              >
                Pinterest
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">What the tool actually does</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-slate-600">
          {capabilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Alongside the converter, the site offers printable paper generators, handwriting practice pages,
          worksheets, puzzles, and creative tools. The assignment maker is different from the converter: it
          produces a clean typed sheet in a normal print font, not a handwritten-style page.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">What it is for</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          This tool is built for notes, drafts, worksheets, journal pages, printable templates, and creative or
          design work where a handwritten look is genuinely useful and appropriate.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-slate-600">
          {useCases.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          For full guidance on appropriate use, see the{" "}
          <Link href="/responsible-use" className="font-semibold text-slate-950 underline">
            Responsible Use page
          </Link>
          .
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">How the site is run</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          There is no account system, and the site does not track what you type. Text is processed locally in
          your browser for preview and export.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          The tool is currently free to use without an account, subscription, or paywall.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          If something is broken, unclear, or missing a feature you need, the fastest way to reach Anwar Malik is
          the{" "}
          <Link href="/contact" className="font-semibold text-slate-950 underline">
            Contact page
          </Link>
          . Real feedback has shaped most of what is on the site so far, and that will continue.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          New here? Start with the free{" "}
          <Link href="/#tool" className="font-semibold text-slate-950 underline">
            text-to-handwriting converter
          </Link>
          , browse the{" "}
          <Link href="/tools" className="font-semibold text-slate-950 underline">
            full tool collection
          </Link>
          , or create a printable page from the{" "}
          <Link href="/templates" className="font-semibold text-slate-950 underline">
            template studio
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
