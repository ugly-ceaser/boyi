import Link from "next/link";
import type { ComponentProps } from "react";
import styles from "./ButtonLink.module.css";

type Props = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary" | "text" | "light";
  size?: "md" | "lg";
  /** Analytics event name sent on click (see lib/analytics). */
  track?: string;
};

export function ButtonLink({ variant = "primary", size = "md", className, track, children, ...rest }: Props) {
  return (
    <Link
      {...rest}
      data-track={track}
      className={[styles.btn, styles[variant], styles[size], className].filter(Boolean).join(" ")}
    >
      <span>{children}</span>
      {variant === "text" && (
        <svg className={styles.arrow} viewBox="0 0 20 12" aria-hidden="true">
          <path d="M1 6h17M13 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </Link>
  );
}
