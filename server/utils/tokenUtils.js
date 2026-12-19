import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const AUTH_COOKIE_NAME = 'richkidd_token';
export const CSRF_COOKIE_NAME = 'richkidd_csrf';

export function signJwtToken(user) {
  return jwt.sign(
    { sub: user._id.toString(), role: user.role },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
}

export function verifyJwtToken(token) {
  return jwt.verify(token, env.jwtSecret);
}

export function generateCsrfToken() {
  return crypto.randomBytes(24).toString('hex');
}

export function setAuthCookies(res, token) {
  const csrfToken = generateCsrfToken();
  const maxAgeMs = 7 * 24 * 60 * 60 * 1000;

  res.cookie(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: env.isProd ? 'none' : 'lax',
    maxAge: maxAgeMs,
    domain: env.cookieDomain || undefined,
    path: '/',
  });

  // Readable by frontend JS for double-submit CSRF header on mutating requests
  res.cookie(CSRF_COOKIE_NAME, csrfToken, {
    httpOnly: false,
    secure: env.isProd,
    sameSite: env.isProd ? 'none' : 'lax',
    maxAge: maxAgeMs,
    domain: env.cookieDomain || undefined,
    path: '/',
  });

  return csrfToken;
}

export function clearAuthCookies(res) {
  const baseOptions = {
    secure: env.isProd,
    sameSite: env.isProd ? 'none' : 'lax',
    domain: env.cookieDomain || undefined,
    path: '/',
  };
  res.clearCookie(AUTH_COOKIE_NAME, { ...baseOptions, httpOnly: true });
  res.clearCookie(CSRF_COOKIE_NAME, { ...baseOptions, httpOnly: false });
}
