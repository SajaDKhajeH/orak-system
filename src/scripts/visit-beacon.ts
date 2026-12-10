// First-party visit counter: tells the ORAK SYSTEM API that this page was loaded. The API records the IP address and
// browser from the request itself, so the payload holds only the path and the external referrer host.
// Nothing is stored in the browser: no cookie, no storage, no identifier.

export interface BeaconEnv {
  location: Pick<Location, 'pathname' | 'hostname'>;
  referrer: string;
  doNotTrack: string | null | undefined;
}

export interface PageViewPayload { path: string; referrer?: string }

/** Returns null when the visit must not be counted (the admin pages, or a visitor who sent Do Not Track). */
export function buildPageView(env: BeaconEnv): PageViewPayload | null {
  if (env.doNotTrack === '1' || env.doNotTrack === 'yes') return null;
  if (env.location.pathname === '/admin' || env.location.pathname.startsWith('/admin/')) return null;

  const payload: PageViewPayload = { path: env.location.pathname };
  if (env.referrer) {
    try {
      // Navigation inside the site is not a referrer worth reporting.
      if (new URL(env.referrer).hostname !== env.location.hostname) payload.referrer = env.referrer;
    } catch { /* an unparsable referrer is simply left out */ }
  }
  return payload;
}

export async function sendPageView(endpoint: string, payload: PageViewPayload, fetchImpl: typeof fetch = fetch): Promise<void> {
  try {
    await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      credentials: 'omit',
      cache: 'no-store',
      keepalive: true,
    });
  } catch { /* Counting visits must never disturb the page. */ }
}

export function startVisitBeacon(): void {
  const endpoint = document.querySelector<HTMLMetaElement>('meta[name="orak-api-base"]')?.content;
  if (!endpoint) return;

  const payload = buildPageView({
    location,
    referrer: document.referrer,
    doNotTrack: navigator.doNotTrack ?? (window as { doNotTrack?: string }).doNotTrack,
  });
  if (payload) void sendPageView(`${endpoint}/page-views`, payload);
}
