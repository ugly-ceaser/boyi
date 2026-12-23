import Link from "next/link";
import { application } from "@/content/site";
import styles from "./sections.module.css";

const LABEL = {
  open: "Applications are open",
  closed: "Applications are currently closed",
  forthcoming: "Applications open soon",
} as const;

/**
 * Communicates the real application status (PRD FR-19).
 * Never claims applications are open unless `application.status` says so.
 */
export function ApplicationStatusNote({ withAction = false }: { withAction?: boolean }) {
  const { status, note } = application;
  return (
    <p className={styles.status} data-status={status}>
      <span className={styles.statusDot} aria-hidden="true" />
      <span>
        {LABEL[status]}
        {note ? `. ${note}` : "."}
        {withAction && status !== "open" && (
          <>
            {" "}
            <Link href="/contact?topic=apprenticeship">Register your interest</Link>
          </>
        )}
      </span>
    </p>
  );
}
