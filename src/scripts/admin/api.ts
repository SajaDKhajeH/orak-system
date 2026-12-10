// The only place the admin page talks to the API. Requests carry the HttpOnly session cookie (credentials: 'include').
import type { RequestDetails, Status } from './format.ts';

export interface DailyViews { date: string; views: number; uniqueVisitors: number }
export interface BrowserStats { browser: string; views: number; uniqueVisitors: number }
export interface VisitorStats { ipAddress: string; browser: string; operatingSystem: string; views: number; firstSeen: string; lastSeen: string }
export interface PageStats { path: string; views: number }
export interface PageViewStats {
  days: number; includesBots: boolean; totalViews: number; uniqueVisitors: number; botViews: number;
  daily: DailyViews[]; browsers: BrowserStats[]; visitors: VisitorStats[]; pages: PageStats[];
}

export interface ProjectRequest {
  id: string; receivedAt: string; status: Status; statusChangedAt: string | null; projectType: string;
  fullName: string; phone: string; budget: number | null; desiredDeliveryTime: string | null; description: string | null;
  details: RequestDetails;
}
export interface ProjectRequestPage {
  items: ProjectRequest[]; page: number; pageSize: number; total: number; countsByStatus: Record<Status, number>;
}

export type LoginResult = 'ok' | 'invalid' | 'rate-limited' | 'error';

/** The session is missing or expired: the page must show the login form. */
export class UnauthorizedError extends Error {}
export class ApiError extends Error {}

export function createApi(baseUrl: string, fetchImpl: typeof fetch = (...args) => fetch(...args)) {
  async function call(path: string, init: RequestInit = {}): Promise<Response> {
    let response: Response;
    try {
      response = await fetchImpl(`${baseUrl}${path}`, {
        ...init,
        credentials: 'include',
        cache: 'no-store',
        headers: { Accept: 'application/json', ...(init.body ? { 'Content-Type': 'application/json' } : {}) },
      });
    } catch {
      throw new ApiError('network');
    }
    if (response.status === 401) throw new UnauthorizedError();
    if (!response.ok) throw new ApiError(`status ${response.status}`);
    return response;
  }

  return {
    async login(username: string, password: string): Promise<LoginResult> {
      try {
        const response = await fetchImpl(`${baseUrl}/sessions`, {
          method: 'POST', credentials: 'include', cache: 'no-store',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ username, password }),
        });
        if (response.ok) return 'ok';
        if (response.status === 401) return 'invalid';
        if (response.status === 429) return 'rate-limited';
        return 'error';
      } catch {
        return 'error';
      }
    },

    /** The signed-in user name, or null when nobody is signed in. */
    async currentUser(): Promise<string | null> {
      try {
        return ((await (await call('/sessions/current')).json()) as { username: string }).username;
      } catch (error) {
        if (error instanceof UnauthorizedError) return null;
        throw error;
      }
    },

    async logout(): Promise<void> {
      try { await call('/sessions/current', { method: 'DELETE' }); } catch { /* the cookie expires on its own */ }
    },

    async stats(days: number, includeBots: boolean): Promise<PageViewStats> {
      return (await (await call(`/page-views/stats?days=${days}&includeBots=${includeBots}`)).json()) as PageViewStats;
    },

    async requests(status: Status | null, page: number, pageSize: number): Promise<ProjectRequestPage> {
      const query = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
      if (status) query.set('status', status);
      return (await (await call(`/project-requests?${query}`)).json()) as ProjectRequestPage;
    },

    async setStatus(id: string, status: Status): Promise<ProjectRequest> {
      const response = await call(`/project-requests/${encodeURIComponent(id)}`, {
        method: 'PATCH', body: JSON.stringify({ status }),
      });
      return (await response.json()) as ProjectRequest;
    },
  };
}

export type AdminApi = ReturnType<typeof createApi>;
