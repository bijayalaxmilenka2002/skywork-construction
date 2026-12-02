/**
 * Lightweight conversion analytics dispatcher.
 * Automatically forwards events to Google Tag Manager (dataLayer) and GA4 (gtag)
 * if present on window, and logs cleanly in development.
 */
export function trackEvent(eventName, payload = {}) {
  if (typeof window === "undefined") return;

  const eventPayload = {
    event: eventName,
    timestamp: new Date().toISOString(),
    ...payload,
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(eventPayload);
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }

  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.info("[Analytics]", eventName, payload);
  }
}
