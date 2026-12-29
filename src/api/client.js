/**
 * Single HTTP API Adapter for RIKO Backend (Java / Javalin + Redis Session Cookies)
 *
 * Security & integration rules (per RIKO Frontend Flow Specification):
 * - Same-origin HTTPS behind Nginx reverse proxy (`/api/...`).
 * - Uses `credentials: 'include'` so HttpOnly sessionID cookies are forwarded automatically.
 * - Never stores auth tokens in localStorage, sessionStorage, or URLs.
 * - Never exposes raw stack traces or infrastructure details to users.
 */

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';
const DEFAULT_TIMEOUT_MS = 15000;

let unauthorizedHandler = null;

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

export class ApiError extends Error {
  constructor({ status, code, message, fieldErrors = null }) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

export function generateRequestUuid() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export async function apiRequest(path, options = {}) {
  const {
    method = 'GET',
    body,
    headers = {},
    timeoutMs = DEFAULT_TIMEOUT_MS,
    requestUuid,
  } = options;

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  const finalHeaders = {
    Accept: 'application/json',
    ...headers,
  };

  if (body !== undefined) {
    finalHeaders['Content-Type'] = 'application/json';
  }
  if (requestUuid) {
    finalHeaders['X-Request-Id'] = requestUuid;
  }

  try {
    const response = await fetch(`${API_BASE}${path}`, {
      method,
      credentials: 'include',
      headers: finalHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    const contentType = response.headers.get('content-type') || '';
    const payload = contentType.includes('application/json')
      ? await response.json().catch(() => null)
      : null;

    if (!response.ok) {
      if (response.status === 401 && typeof unauthorizedHandler === 'function') {
        unauthorizedHandler();
      }

      throw new ApiError({
        status: response.status,
        code: payload?.code || `HTTP_${response.status}`,
        message:
          payload?.message ||
          (response.status === 401
            ? 'Your session has expired. Please sign in again.'
            : response.status === 403
              ? 'You do not have permission to perform this action.'
              : response.status >= 500
                ? 'Service is temporarily unavailable. Please check the outcome before retrying.'
                : 'Unable to complete the request. Please check your input.'),
        fieldErrors: payload?.fieldErrors || null,
      });
    }

    return payload;
  } catch (err) {
    if (err instanceof ApiError) throw err;

    throw new ApiError({
      status: 503,
      code: err?.name === 'AbortError' ? 'TIMEOUT' : 'NETWORK_ERROR',
      message:
        'Connection issue or request timed out. Your unsent data is preserved—please check your connection and retry.',
    });
  } finally {
    window.clearTimeout(timeoutId);
  }
}
