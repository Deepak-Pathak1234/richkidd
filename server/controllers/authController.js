import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import {
  clearAuthCookies,
  CSRF_COOKIE_NAME,
  generateCsrfToken,
  setAuthCookies,
  signJwtToken,
} from '../utils/tokenUtils.js';

export const register = asyncHandler(async (req, res) => {
  const { name, email, phone = '', password } = req.body;
  const normalizedEmail = email.toLowerCase();

  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) {
    throw new ApiError(409, 'An account with this email already exists.');
  }

  // Strictly hardcode role to 'customer'; never allow self-promotion to admin
  const user = await User.create({
    name,
    email: normalizedEmail,
    phone,
    password,
    role: 'customer',
  });

  const token = signJwtToken(user);
  const csrfToken = setAuthCookies(res, token);

  res.status(201).json({
    success: true,
    message: 'Account created successfully.',
    user,
    token,
    csrfToken,
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const normalizedEmail = email.toLowerCase();

  const user = await User.findOne({ email: normalizedEmail }).select('+password');
  if (!user) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const token = signJwtToken(user);
  const csrfToken = setAuthCookies(res, token);

  res.json({
    success: true,
    message: 'Signed in successfully.',
    user: user.toJSON(),
    token,
    csrfToken,
  });
});

export const logout = asyncHandler(async (_req, res) => {
  clearAuthCookies(res);
  res.json({
    success: true,
    message: 'Signed out successfully.',
  });
});

export const getMe = asyncHandler(async (req, res) => {
  let csrfToken = req.cookies?.[CSRF_COOKIE_NAME];
  if (!csrfToken) {
    csrfToken = generateCsrfToken();
    res.cookie(CSRF_COOKIE_NAME, csrfToken, {
      httpOnly: false,
      secure: env.isProd,
      sameSite: env.isProd ? 'none' : 'lax',
      domain: env.cookieDomain || undefined,
      path: '/',
    });
  }

  res.json({
    success: true,
    user: req.user,
    csrfToken,
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, phone, address } = req.body;

  if (name !== undefined) req.user.name = name;
  if (phone !== undefined) req.user.phone = phone;
  if (address !== undefined) {
    req.user.address = {
      line1: address.line1 ?? req.user.address?.line1 ?? '',
      city: address.city ?? req.user.address?.city ?? '',
      state: address.state ?? req.user.address?.state ?? '',
      pinCode: address.pinCode ?? req.user.address?.pinCode ?? '',
    };
  }

  await req.user.save();

  res.json({
    success: true,
    message: 'Profile updated.',
    user: req.user,
  });
});
