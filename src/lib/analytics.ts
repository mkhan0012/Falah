export type VyomaAnalyticsEvent =
  | "generate_lead"
  | "request_proposal"
  | "summit_audit_request"
  | "quick_lead_query"
  | "whatsapp_click"
  | "phone_click"
  | "email_click";

/**
 * Push a structured conversion event to Google Tag Manager / GA4 dataLayer.
 */
export function trackEvent(
  event: VyomaAnalyticsEvent,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window === "undefined") return;
  const win = window as Window & { dataLayer?: Array<Record<string, unknown>> };
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({
    event,
    ...params,
  });
}
