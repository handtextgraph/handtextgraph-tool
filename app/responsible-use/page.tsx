import Link from "next/link";
import { defaultSocialImage } from "@/lib/seo";

export const metadata = {
  title: "Responsible Use | HandTextGraph",
  description:
    "Learn how to use HandTextGraph responsibly for notes, drafts, worksheets, examples, journal pages, documents, and creative projects.",
  alternates: {
    canonical: "/responsible-use",
  },
  openGraph: {
    title: "Responsible Use | HandTextGraph",
    description:
      "Learn how to use HandTextGraph responsibly for notes, drafts, worksheets, examples, journal pages, documents, and creative projects.",
    url: "/responsible-use",
    type: "website",
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Responsible Use | HandTextGraph",
    description:
      "Learn how to use HandTextGraph responsibly for notes, drafts, worksheets, examples, journal pages, documents, and creative projects.",
    images: [defaultSocialImage.url],
  },
};

const recommendedUses = [
  "Creating notes, revision pages, and printable learning material",
  "Preparing drafts, examples, worksheets, templates, and classroom resources",
  "Formatting content into handwritten-style documents, journal pages, and visual previews",
  "Making personal notes, letters, recipe cards, greeting card drafts, and creative mockups",
];

const avoidUses = [
  "Misrepresenting generated pages or authorship",
  "Bypassing school, college, workplace, or platform rules",
  "Creating false records, forged signatures, misleading submissions, or deceptive materials",
  "Creating or distributing completed term papers, answers, credentials, or documents intended to deceive",
  "Imitating another person's handwriting, signature, identity, or authorization",
  "Using generated output in a way that violates someone else's instructions, rights, or trust",
];

export default function ResponsibleUsePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Responsible Use</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
        Use HandTextGraph clearly and honestly
      </h1>
      <p className="mt-4 text-sm text-slate-500">Last updated: December 2, 2026.</p>
      <p className="mt-6 text-lg leading-8 text-slate-600">
        HandTextGraph is designed to help people create readable handwritten-style pages for notes, drafts,
        worksheets, examples, printable resources, journal pages, and documents. It should be used in ways that
        respect instructions, workplace rules, creative ownership, and the trust of readers.
      </p>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Good uses</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-slate-600">
          {recommendedUses.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Do not use it for</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-slate-600">
          {avoidUses.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">For notes, documents, and learning resources</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          HandTextGraph works best as a planning, drafting, formatting, and preview tool. Use it to make your
          work easier to read, organize, print, or share.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Review the final page for readability, completeness, and accuracy before printing or sharing it.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">School and work rules still apply</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          If your school, college, or workplace requires work to be written by hand, or forbids generated
          output, that rule is not changed by using this tool. Handing in a generated page as if you wrote it
          out by hand, or as if it is someone else&apos;s work, is misrepresentation — even when the tool itself
          worked exactly as intended.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          When in doubt, ask the teacher, examiner, or manager first, and describe generated output accurately
          when its origin matters.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">What the tool does not do</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          HandTextGraph formats text supplied by the user. It does not write essays, solve questions, generate
          answers, copy a person&apos;s handwriting, reproduce signatures, create credentials, or verify
          authorship.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          The handwriting-to-text tool only extracts text that is already there; it does not certify a document
          or prove who wrote it. The assignment maker produces typed output in a normal print font — it does
          not make anything look handwritten.
        </p>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          A handwritten-style appearance does not establish that a page was physically written by hand. When
          the origin of a document matters, describe generated output accurately and follow the rules that
          apply to it.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Simple rule</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Use the tool to make legitimate work easier to read and manage, not to mislead people about how that
          work was created. If you are unsure whether a use is honest, it probably needs a clearer explanation
          to the person receiving it — or a different approach altogether. The full rules are in the{" "}
          <Link href="/terms" className="font-semibold text-slate-950 underline">
            Terms and Conditions
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
