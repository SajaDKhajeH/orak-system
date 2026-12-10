// Base URL of the ORAK SYSTEM API (api.orak-system.ir). Override at build time with PUBLIC_API_BASE_URL.
// Used by the visit beacon and the admin page; the project-request form reads the same variable on its own.
export const apiBaseUrl = (import.meta.env.PUBLIC_API_BASE_URL || 'https://api.orak-system.ir').replace(/\/+$/, '');
