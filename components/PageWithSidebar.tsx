"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Hosts the site-wide sidebar beside the page content.
 *
 * At >=1024px: a two-column grid — content + a 300px sidebar
 * (the example site's pattern: minmax(0,1fr) 300px, gap 1.75rem).
 * Below 1024px: a single column, the sidebar stacked below the
 * content. The sidebar is NOT sticky and has no internal scrollbar;
 * it scrolls with the page.
 *
 * The sidebar itself is passed in as a prop so it stays a server
 * component (it reads lib/guides.ts / lib/tool-catalog.ts).
 *
 * Admin (/admin) and media (/media) routes are not public pages and
 * get no sidebar — they render the children alone.
 */
export function PageWithSidebar({
  children,
  sidebar,
}: {
  children: ReactNode;
  sidebar: ReactNode;
}) {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin") || pathname?.startsWith("/media")) {
    return <>{children}</>;
  }

  return (
    <div className="mx-auto w-full max-w-[78rem] px-4 sm:px-6 lg:px-8">
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-7">
        <div className="min-w-0">{children}</div>
        <div className="mb-14 mt-12 lg:mb-16 lg:mt-16">{sidebar}</div>
      </div>
    </div>
  );
}
