import type { EnquiryState } from "@/lib/enquiry";
import styles from "./forms.module.css";

export function FormStatus({ state }: { state: EnquiryState }) {
  if (state.status === "idle" || !state.message) return null;
  return (
    <div className={styles.status} data-kind={state.status} role={state.status === "success" ? "status" : "alert"}>
      {state.message}
    </div>
  );
}
