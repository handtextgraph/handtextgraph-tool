import Image from "next/image";
import Link from "next/link";
import type { Guide } from "@/lib/guides";

/**
 * GuideCard — the single shared blog card for handtextgraph.com guides.
 *
 * Anatomy (top to bottom, per blog-card-conventions-2026-12-02):
 *   16:9 featured image -> date meta -> linked title (h3, 2-line clamp)
 *   -> excerpt from the guide's real description (3-line clamp)
 *   -> plain "Read more ->" text link, pinned to the card bottom.
 *
 * No author, no counts, no ratings, no button-styled CTA, no whole-card
 * link: image, title and CTA are separate links to the same guide URL.
 * Guides have no category assigned, so the meta line is the date alone.
 */
function formatCardDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function GuideCard({ guide }: { guide: Guide }) {
  const href = `/guides/${guide.slug}`;
  return (
    <article className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_2px_8px_rgba(17,24,39,0.06)]">
      <Link
        href={href}
        aria-label={guide.title}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-blue"
      >
        <Image
          src={guide.image}
          alt={guide.imageAlt}
          width={1200}
          height={675}
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="aspect-[16/9] w-full object-cover"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        {guide.datePublished ? (
          <p className="text-sm text-[#4B5563]">
            <time dateTime={guide.datePublished}>
              {formatCardDate(guide.datePublished)}
            </time>
          </p>
        ) : null}
        <h3 className="mt-2 font-heading text-xl font-extrabold leading-snug text-brand-ink">
          <Link
            href={href}
            className="rounded-sm hover:text-brand-blue hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          >
            {guide.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 leading-7 text-[#4B5563]">
          {guide.description}
        </p>
        <p className="mt-auto pt-4">
          <Link
            href={href}
            className="rounded-sm font-extrabold text-brand-blue hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          >
            Read more <span aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </article>
  );
}
