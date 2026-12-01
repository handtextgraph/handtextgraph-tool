import Link from "next/link";
import { defaultSocialImage } from "@/lib/seo";

export const metadata = {
  title: "Terms and Conditions | HandTextGraph",
  description:
    "Read the terms for using HandTextGraph, including acceptable use, user responsibility, generated output, third-party services, and limitations.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms and Conditions | HandTextGraph",
    description:
      "Read the terms for using HandTextGraph, including acceptable use, user responsibility, generated output, third-party services, and limitations.",
    url: "/terms",
    type: "website",
    images: [defaultSocialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms and Conditions | HandTextGraph",
    description:
      "Read the terms for using HandTextGraph, including acceptable use, user responsibility, generated output, third-party services, and limitations.",
    images: [defaultSocialImage.url],
  },
};

const acceptableUses = [
  "Creating notes, drafts, worksheets, examples, journal pages, documents, and creative project previews",
  "Preparing printable pages, writing samples, teaching resources, and personal productivity material",
  "Testing handwriting styles, paper layouts, spacing, and export formats for your own work",
];

const prohibitedUses = [
  "Using the service for illegal, harmful, deceptive, abusive, or misleading activity",
  "Misrepresenting generated output, authorship, identity, credentials, or ownership",
  "Uploading, entering, or sharing content that violates another person's rights",
  "Attempting to disrupt, scrape, overload, reverse engineer, or abuse the website or its infrastructure",
  "Using the service in a way that violates school, workplace, platform, or legal policies that apply to you",
];

const sections = [
  {
    title: "Service overview",
    text: "HandTextGraph provides a free text-to-handwriting converter and a collection of handwriting, worksheet, printable paper, puzzle, assignment, and creative page tools. The service supports general productivity, teaching, practice, design, journaling, and personal document workflows. There are no user accounts, and the tools are free to use without signing up.",
  },
  {
    title: "Your responsibility",
    text: "You are responsible for the text you enter, the files you create, and how you use or share generated output. Review your pages before printing, publishing, sending, or relying on them.",
  },
  {
    title: "Generated output",
    text: "Generated handwritten-style pages are based on the text and settings you provide. HandTextGraph does not guarantee that output will be error-free, suitable for every purpose, or accepted by any third party. You should verify spelling, formatting, readability, and accuracy. A handwritten-style appearance does not mean a page was physically written by hand, and it does not prove who wrote it.",
  },
  {
    title: "What the tools do and do not do",
    text: "The converter formats text you supply into handwritten-style pages. The handwriting-to-text tool extracts text only; it does not verify authorship or turn a photo of handwriting into a certified document. The assignment maker produces a clean typed sheet in a normal print font, not a handwritten-style page. No tool on this site writes essays, solves questions, generates answers, copies a person's handwriting, reproduces signatures, or creates credentials.",
  },
  {
    title: "Intellectual property",
    text: "The HandTextGraph website, branding, design, software interface, templates, and visual elements are owned by HandTextGraph or its licensors unless stated otherwise. You may not copy, reproduce, sell, or redistribute the website or its content without permission. We do not host font files for download.",
  },
  {
    title: "Your content",
    text: "You keep responsibility for content you enter into the tool. You confirm that you have the necessary rights to use that content and that it does not violate laws, third-party rights, or applicable policies. Text you enter is processed in your browser and is not stored in an account, because there are no accounts.",
  },
  {
    title: "Third-party services",
    text: "The website uses third-party services for hosting, analytics, contact-form delivery, security, and linked external resources. Those services operate under their own terms and privacy policies. The Privacy Policy explains the services that receive information through this website.",
  },
  {
    title: "Service availability",
    text: "We aim to keep the website available and useful, but we do not guarantee uninterrupted access. Features may change, pause, or be removed as we improve the service, fix bugs, or perform maintenance.",
  },
  {
    title: "Disclaimers",
    text: "HandTextGraph is provided on an as-is and as-available basis. We do not promise that the service will meet every requirement, produce perfect results, remain error-free, or be compatible with every device, browser, printer, or file workflow.",
  },
  {
    title: "Limitation of liability",
    text: "To the fullest extent permitted by law, HandTextGraph is not liable for indirect, incidental, special, consequential, or punitive damages, or for loss of data, revenue, reputation, business, or opportunity related to use of the website.",
  },
  {
    title: "Changes to these terms",
    text: "We may update these Terms and Conditions from time to time. Continued use of the website after changes are posted means you accept the updated terms.",
  },
];

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Terms and Conditions</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">Terms and Conditions</h1>
      <p className="mt-4 text-sm text-slate-500">Last updated: December 2, 2026.</p>
      <p className="mt-6 text-lg leading-8 text-slate-600">
        Welcome to HandTextGraph. These Terms and Conditions explain the rules for using our website, converter,
        templates, generators, and related services.
      </p>
      <p className="mt-4 text-lg leading-8 text-slate-600">
        HandTextGraph is an independently operated website. By using it, you agree to these terms. If you do not
        agree with them, please do not use the website.
      </p>

      <div className="mt-12 space-y-12">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl font-semibold text-slate-950">{section.title}</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{section.text}</p>
          </section>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Acceptable uses</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          You may use HandTextGraph for legitimate personal, creative, professional, and educational workflows,
          including:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-slate-600">
          {acceptableUses.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Prohibited uses</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          You agree not to use HandTextGraph for the following:
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-slate-600">
          {prohibitedUses.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          For more guidance on honest use, including school and workplace rules, see the{" "}
          <Link href="/responsible-use" className="font-semibold text-slate-950 underline">
            Responsible Use page
          </Link>
          .
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Termination or restriction</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          We may restrict, block, or discontinue access to the website or features if we believe the service is
          being abused, used unlawfully, or used in a way that harms the website, other users, or third-party
          rights.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Governing terms</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          These terms are intended to be interpreted reasonably and in line with applicable law. If any part of
          these terms is found invalid or unenforceable, the remaining sections will continue to apply.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-950">Contact</h2>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Questions about these terms can be sent through the{" "}
          <Link className="font-semibold text-slate-950 underline" href="/contact">
            Contact page
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
