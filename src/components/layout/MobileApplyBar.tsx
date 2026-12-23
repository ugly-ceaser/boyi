"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import styles from "./MobileApplyBar.module.css";

/**
 * Subtle fixed Apply CTA for small screens (PRD 9.2). Appears after the
 * visitor scrolls past the hero, hides near the page end where the final
 * CTA and footer already offer the same action, and can be dismissed.
 */
const noopSubscribe = () => () => {};

export function MobileApplyBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [dismissedNow, setDismissedNow] = useState(false);
  const dismissedBefore = useSyncExternalStore(
    noopSubscribe,
    () => sessionStorage.getItem("boyi-apply-bar") === "dismissed",
    () => false,
  );
  const dismissed = dismissedNow || dismissedBefore;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const nearEnd = window.innerHeight + y > document.documentElement.scrollHeight - 900;
      setVisible(y > window.innerHeight * 0.9 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (dismissed || pathname.startsWith("/programme")) return null;

  return (
    <div className={styles.bar} data-visible={visible} aria-hidden={!visible}>
      <Link href="/programme#apply" className={styles.cta} data-track="apply_clicked" tabIndex={visible ? 0 : -1}>
        Begin your journey
      </Link>
      <button
        type="button"
        className={styles.close}
        tabIndex={visible ? 0 : -1}
        onClick={() => {
          sessionStorage.setItem("boyi-apply-bar", "dismissed");
          setDismissedNow(true);
        }}
      >
        <span className="visually-hidden">Dismiss</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 7l10 10M17 7L7 17" />
        </svg>
      </button>
    </div>
  );
}
