"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitPartnershipEnquiry } from "@/app/actions/enquiries";
import { partnershipTypes } from "@/content/site";
import { formKey, initialEnquiryState } from "@/lib/enquiry";
import { track } from "@/lib/analytics";
import { Select, SpamGuard, TextArea, TextField } from "./Field";
import { FormStatus } from "./FormStatus";
import styles from "./forms.module.css";

export function PartnershipForm() {
  const [state, action, pending] = useActionState(submitPartnershipEnquiry, initialEnquiryState);
  const startedRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const e = state.errors ?? {};
  const v = state.values ?? {};

  useEffect(() => {
    if (startedRef.current && !startedRef.current.value) startedRef.current.value = String(Date.now());
  });
  useEffect(() => {
    if (state.status === "success") track("partnership_enquiry_submitted");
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
        <TextField name="fullName" label="Full name" autoComplete="name" error={e.fullName} defaultValue={v.fullName} />
        <TextField name="organisation" label="Organisation name" autoComplete="organization" hint="Supporting as an individual? Write “Individual”." error={e.organisation} defaultValue={v.organisation} />
      </div>
      <div className={styles.row}>
        <TextField name="email" type="email" label="Email address" autoComplete="email" error={e.email} defaultValue={v.email} />
        <TextField name="website" label="Organisation website" optional autoComplete="url" error={e.website} defaultValue={v.website} />
      </div>
      <Select name="partnershipType" label="Type of partnership interest" options={partnershipTypes} error={e.partnershipType} defaultValue={v.partnershipType} />
      <TextArea name="contribution" label="Proposed contribution or area of support" optional rows={3} error={e.contribution} defaultValue={v.contribution} />
      <TextArea name="message" label="Message" hint="Tell us about your organisation and what you'd like to explore together." error={e.message} defaultValue={v.message} />
      <SpamGuard />
      <input ref={startedRef} type="hidden" name="started_at" defaultValue="" />
      <div className={styles.actions}>
        <button type="submit" className={styles.submit} disabled={pending}>
          {pending ? "Sending…" : "Send partnership enquiry"}
        </button>
        <p className={styles.privacy}>
          We only use these details to reply to your enquiry. See our <a href="/privacy">privacy policy</a>.
        </p>
      </div>
    </form>
  );
}
