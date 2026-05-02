/**
 * Simple event tracking placeholder.
 *
 * INTERFACE — replace the console.log with a real provider (Segment, PostHog, GA4, etc.)
 * Keep the function signature stable so call sites don't need to change.
 */
export function track(event: string, props?: Record<string, unknown>) {
  // TODO(backend): forward to real analytics provider
  if (typeof window !== 'undefined') {
    // eslint-disable-next-line no-console
    console.log(`[analytics] ${event}`, props ?? {});
  }
}

export function pageView(path: string) {
  track('page_view', { path });
}