// The only place that talks to the ORAK SYSTEM API. No data is logged or stored.
import type { ProjectRequestPayload } from './logic.ts';

export type SubmitResult =
  | { kind: 'ok'; id: string }
  | { kind: 'validation'; fieldErrors: Record<string, string> }
  | { kind: 'rate-limited' }
  | { kind: 'timeout' }
  | { kind: 'network' }
  | { kind: 'invalid-response' }
  | { kind: 'server-error'; status: number };

export interface ApiConfig { endpoint: string; timeoutMs: number }

export async function submitProjectRequest(
  payload: ProjectRequestPayload,
  config: ApiConfig,
  fetchImpl: typeof fetch = fetch,
): Promise<SubmitResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), config.timeoutMs);

  let response: Response;
  try {
    response = await fetchImpl(config.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      credentials: 'omit',
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
      signal: controller.signal,
    });
  } catch (error) {
    // Offline, DNS, TLS and CORS failures all surface as TypeError; an abort means our timeout fired.
    return error instanceof DOMException && error.name === 'AbortError' ? { kind: 'timeout' } : { kind: 'network' };
  } finally {
    clearTimeout(timer);
  }

  if (response.status === 429) return { kind: 'rate-limited' };

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    body = undefined;
  }

  if (response.ok) {
    // Success only for a 2xx whose body echoes the id we sent: anything else is not proof the request was stored.
    const id = (body as { id?: unknown } | undefined)?.id;
    return typeof id === 'string' && id.toLowerCase() === payload.clientRequestId.toLowerCase()
      ? { kind: 'ok', id }
      : { kind: 'invalid-response' };
  }

  if (response.status === 400 || response.status === 422) {
    const raw = (body as { errors?: unknown } | undefined)?.errors;
    const fieldErrors: Record<string, string> = {};
    if (raw && typeof raw === 'object') {
      for (const [key, value] of Object.entries(raw)) {
        fieldErrors[key] = Array.isArray(value) ? String(value[0] ?? '') : String(value ?? '');
      }
    }
    return { kind: 'validation', fieldErrors };
  }

  return { kind: 'server-error', status: response.status };
}
