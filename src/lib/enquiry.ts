/** Shared types and validation for enquiry forms (used on the server). */

export type FieldErrors = Record<string, string>;

export type EnquiryState = {
  status: "idle" | "success" | "error" | "unavailable";
  message?: string;
  errors?: FieldErrors;
  values?: Record<string, string>;
};

export const initialEnquiryState: EnquiryState = { status: "idle" };

/** Stable key for a form render, changing whenever a submission returns. */
export function formKey(state: EnquiryState) {
  return `${state.status}:${JSON.stringify(state.values ?? {})}:${state.message ?? ""}`;
}

const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;

export function text(fd: FormData, key: string, max = 2000) {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export function requireField(errors: FieldErrors, key: string, value: string, label: string) {
  if (!value) errors[key] = `Please enter ${label}.`;
}

export function validateEmail(errors: FieldErrors, value: string) {
  if (!value) errors.email = "Please enter your email address.";
  else if (!EMAIL.test(value)) errors.email = "Please enter a valid email address, like name@example.com.";
}

export function validateUrl(errors: FieldErrors, key: string, value: string) {
  if (!value) return;
  try {
    const u = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    if (!u.hostname.includes(".")) throw new Error("no tld");
  } catch {
    errors[key] = "Please enter a valid website address, or leave this blank.";
  }
}

/**
 * Basic bot checks: a hidden honeypot field must stay empty and the form
 * must not be submitted implausibly fast after it was rendered.
 */
export function looksLikeSpam(fd: FormData) {
  if (text(fd, "company_url_confirm")) return true;
  const started = Number(text(fd, "started_at"));
  if (!started || Number.isNaN(started)) return false;
  return Date.now() - started < 2500;
}
