"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, useEffect, useRef } from "react";
import { submitGeneralEnquiry } from "@/app/actions/enquiries";
import { enquiryCategories } from "@/content/site";
import { formKey, initialEnquiryState } from "@/lib/enquiry";
import { track } from "@/lib/analytics";
import { Select, SpamGuard, TextArea, TextField } from "./Field";
import { FormStatus } from "./FormStatus";
import styles from "./forms.module.css";

export function ContactForm() {
  const params = useSearchParams();
  const topic = params.get("topic") ?? "";
  const preset = enquiryCategories.some((c) => c.value === topic) ? topic : undefined;

  const [state, action, pending] = useActionState(submitGeneralEnquiry, initialEnquiryState);
  const startedRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const e = state.errors ?? {};
  const v = state.values ?? {};

  useEffect(() => {
    if (startedRef.current && !startedRef.current.value) startedRef.current.value = String(Date.now());
  });
  useEffect(() => {
    if (state.status === "success") track("general_enquiry_submitted");
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} className={styles.done}>
        <FormStatus state={state} />
      </div>
    );
  }

  return (
    // Re-key on each result so selects and inputs re-apply the returned values
    // after React's automatic form reset.
    <form key={formKey(state)} action={action} className={styles.form} noValidate>
      <div ref={statusRef} tabIndex={-1}>
        <FormStatus state={state} />
      </div>
      <div className={styles.row}>
        <TextField name="name" label="Name" autoComplete="name" error={e.name} defaultValue={v.name} />
        <TextField name="email" type="email" label="Email address" autoComplete="email" error={e.email} defaultValue={v.email} />
      </div>
      <Select name="category" label="What is your enquiry about?" options={enquiryCategories} error={e.category} defaultValue={v.category ?? preset} />
      <TextArea name="message" label="Message" error={e.message} defaultValue={v.message} rows={6} />
      <SpamGuard />
      <input ref={startedRef} type="hidden" name="started_at" defaultValue="" />
      <div className={styles.actions}>
        <button type="submit" className={styles.submit} disabled={pending}>
          {pending ? "Sending…" : "Send message"}
        </button>
        <p className={styles.privacy}>
          We only use these details to reply to you. See our <a href="/privacy">privacy policy</a>.
        </p>
      </div>
    </form>
  );
}
