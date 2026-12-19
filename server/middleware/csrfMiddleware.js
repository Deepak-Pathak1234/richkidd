import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import { AUTH_COOKIE_NAME, CSRF_COOKIE_NAME } from '../utils/tokenUtils.js';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

/**
 * Enforces CSRF protection for cookie-authenticated state-changing requests.
 * Supports double-submit X-CSRF-Token header matching the richkidd_csrf cookie,
 * while also validating Origin against normalized allowedOrigins when present.
 */
export function verifyCsrf(req, _res, next) {
  if (SAFE_METHODS.has(req.method)) return next();

  // If authenticated purely via Bearer header (no auth cookie), CSRF via cookie does not apply
  const hasAuthCookie = Boolean(req.cookies?.[AUTH_COOKIE_NAME]);
  if (!hasAuthCookie) return next();

  const rawOrigin = req.headers.origin;
  if (rawOrigin) {
    const normalizedOrigin = rawOrigin.trim().replace(/\/+$/, '');
    if (!env.allowedOrigins.includes(normalizedOrigin)) {
      return next(new ApiError(403, 'CSRF origin check failed.'));
    }
  }

  const csrfCookie = req.cookies?.[CSRF_COOKIE_NAME];
  const csrfHeader = req.headers['x-csrf-token'];

  if (!csrfCookie || !csrfHeader || csrfCookie !== csrfHeader) {
    return next(new ApiError(403, 'Invalid or missing CSRF token.'));
  }

  return next();
}
