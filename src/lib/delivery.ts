/**
 * Enquiry delivery. Server-side only.
 *
 * Configure in the deployment environment (never commit values):
 *   RESEND_API_KEY        API key for https://resend.com (or swap this module for another provider)
 *   ENQUIRY_EMAIL_TO      Inbox that receives enquiries (confirmed by BOYI)
 *   ENQUIRY_EMAIL_FROM    Verified sender, e.g. "BOYI Website <website@your-domain>"
 *
 * If any value is missing, delivery reports "unconfigured" and the visitor is
 * told plainly. Submissions are never silently discarded.
 */
export type DeliveryResult = { ok: true } | { ok: false; reason: "unconfigured" | "failed" };

export async function deliverEnquiry(opts: {
  subject: string;
  replyTo: string;
  fields: [label: string, value: string][];
}): Promise<DeliveryResult> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_EMAIL_TO;
  const from = process.env.ENQUIRY_EMAIL_FROM;
  if (!key || !to || !from) return { ok: false, reason: "unconfigured" };

  const body = opts.fields.map(([label, value]) => `${label}:\n${value || "—"}`).join("\n\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()),
        reply_to: opts.replyTo,
        subject: opts.subject,
        text: body,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[enquiry] delivery failed", res.status);
      return { ok: false, reason: "failed" };
    }
    return { ok: true };
  } catch (err) {
    console.error("[enquiry] delivery error", err instanceof Error ? err.message : "unknown");
    return { ok: false, reason: "failed" };
  }
}
