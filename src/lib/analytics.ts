/**
 * Minimal, provider-agnostic analytics.
 *
 * No analytics provider is configured yet (PENDING: BOYI to choose one and
 * confirm consent requirements). Events are pushed to `window.dataLayer`
 * if a tag manager has created it, and always dispatched as a DOM
 * `boyi:analytics` event so any provider can subscribe later.
 * No personal information is ever included in event payloads.
 */
export type AnalyticsEvent =
  | "homepage_view"
  | "hero_animation_started"
  | "hero_animation_completed"
  | "apply_clicked"
  | "programme_section_viewed"
  | "programme_cta_clicked"
  | "partnership_cta_clicked"
  | "partnership_enquiry_submitted"
  | "general_enquiry_submitted";

type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function track(event: AnalyticsEvent | string, props: Props = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer?.push({ event, ...props });
  window.dispatchEvent(new CustomEvent("boyi:analytics", { detail: { event, ...props } }));
  if (process.env.NODE_ENV === "development") {
    console.debug("[analytics]", event, props);
  }
}
