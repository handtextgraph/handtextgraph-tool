import type { Metadata } from "next";
import Link from "next/link";
import { GuideCard } from "@/components/GuideCard";
import { getPublishedGuides } from "@/lib/guides";
import { absoluteUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Guides — How to Convert Text to Handwriting and More | HandTextGraph",
  description:
    "Step-by-step guides for the HandTextGraph studio: convert text to handwriting, make signatures, word searches, invitations, and printable paper — free, in your browser.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Guides — How to Convert Text to Handwriting and More | HandTextGraph",
    description:
      "Step-by-step guides for the HandTextGraph studio: convert text to handwriting, make signatures, word searches, invitations, and printable paper — free, in your browser.",
    url: "/guides",
    type: "website",
    images: [{ url: absoluteUrl("/images/guides/text-to-handwriting.webp"), alt: "Lined notebook page with blue cursive handwriting, a blue pen, and keyboard keys turning into handwriting strokes" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guides — How to Convert Text to Handwriting and More | HandTextGraph",
    description:
      "Step-by-step guides for the HandTextGraph studio: convert text to handwriting, make signatures, word searches, invitations, and printable paper — free, in your browser.",
    images: [absoluteUrl("/images/guides/text-to-handwriting.webp")],
  },
};

export default function GuidesPage() {
  const guides = getPublishedGuides();
  return (
    <main className="bg-brand-paper text-brand-ink">
      <section className="border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-xs font-extrabold uppercase tracking-[.24em] text-brand-blue">
            Guides
          </p>
          <h1 className="mt-4 max-w-3xl font-heading text-4xl font-extrabold leading-tight tracking-[-.04em] sm:text-5xl">
            Learn the studio, one guide at a time.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4B5563]">
            Short, practical how-tos for the HandTextGraph tools — what each
            one really does, the steps to use it, and the tips that keep the
            result looking right. New guides arrive regularly.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <h2 className="font-heading text-3xl font-extrabold leading-tight tracking-[-.04em] text-brand-ink">
          All guides
        </h2>
        {guides.length === 0 ? (
          <p className="mt-4 text-lg leading-8 text-[#4B5563]">
            The first guide is on its way — check back soon.
          </p>
        ) : (
          <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((guide) => (
              <li key={guide.slug} className="flex">
                <GuideCard guide={guide} />
              </li>
            ))}
          </ul>
        )}

        <div className="mt-14 border-t border-[#E5E7EB] pt-10">
          <h2 className="font-heading text-2xl font-extrabold text-brand-ink">
            Prefer to skip the reading?
          </h2>
          <p className="mt-2 max-w-2xl leading-7 text-[#4B5563]">
            Every guide is built around a free tool that runs in your
            browser. Open the studio and try it while you read.
          </p>
          <Link
            href="/#studio"
            className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-brand-blue px-5 py-3 font-extrabold text-white hover:bg-[#1D4ED8]"
          >
            Open the handwriting studio →
          </Link>
        </div>
      </section>
    </main>
  );
}
