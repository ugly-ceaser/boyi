"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track } from "@/lib/analytics";

/** Sends `data-track` click events and a page-view event per route. */
export function ClickTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/") track("homepage_view");
  }, [pathname]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (!el?.dataset.track) return;
      track(el.dataset.track, { location: el.closest("[data-section]")?.getAttribute("data-section") ?? "unknown" });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
