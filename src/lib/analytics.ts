import posthog from 'posthog-js';

export type DossierEventName =
  | 'dossier_language_switched'
  | 'dossier_email_copied'
  | 'dossier_video_opened'
  | 'dossier_external_link_clicked';

export function initAnalytics() {
  const apiKey = import.meta.env.VITE_POSTHOG_KEY;
  const apiHost = import.meta.env.VITE_POSTHOG_HOST || 'https://posthog.com';

  if (!apiKey) return;

  posthog.init(apiKey, {
    api_host: apiHost,
    person_profiles: 'identified_only',
    capture_pageview: true,
    capture_pageleave: true,
    autocapture: true,
  });
}

export function trackEvent(
  eventName: DossierEventName,
  properties?: Record<string, string | boolean>
) {
  if (!import.meta.env.VITE_POSTHOG_KEY) return;
  posthog.capture(eventName, properties);
}
