import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';

export interface ApiErrorEnvelope {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
}

export function apiError(
  code: string,
  message: string,
  status: number,
  details?: Record<string, unknown>,
  headers?: HeadersInit
): NextResponse<ApiErrorEnvelope> {
  return NextResponse.json(
    {
      success: false,
      error: {
        code,
        message,
        ...(details ? { details } : {})
      }
    },
    { status, headers }
  );
}

/**
 * Constant-time server-side admin bearer token verification.
 * Reads NETALENS_ADMIN_TOKEN exclusively from process.env (never hardcoded).
 * Fails closed (503 if unconfigured, 401/403 if missing/invalid).
 */
export function verifyAdminAuthorization(request: NextRequest): {
  authorized: boolean;
  response?: NextResponse<ApiErrorEnvelope>;
} {
  const expectedToken = (process.env.NETALENS_ADMIN_TOKEN || '').trim();
  if (!expectedToken) {
    return {
      authorized: false,
      response: apiError(
        'ADMIN_AUTH_NOT_CONFIGURED',
        'Administrative endpoints are disabled until NETALENS_ADMIN_TOKEN is configured in server environment.',
        503
      )
    };
  }

  const authHeader = request.headers.get('authorization') || '';
  const xAdminToken = request.headers.get('x-admin-token') || '';
  let provided = '';

  if (authHeader.toLowerCase().startsWith('bearer ')) {
    provided = authHeader.slice(7).trim();
  } else if (xAdminToken) {
    provided = xAdminToken.trim();
  }

  if (!provided) {
    return {
      authorized: false,
      response: apiError(
        'UNAUTHORIZED',
        'Missing administrative authentication token.',
        401,
        undefined,
        { 'WWW-Authenticate': 'Bearer realm="netalens-admin"' }
      )
    };
  }

  const expectedBuf = Buffer.from(expectedToken, 'utf8');
  const providedBuf = Buffer.from(provided, 'utf8');

  if (
    expectedBuf.length !== providedBuf.length ||
    !crypto.timingSafeEqual(expectedBuf, providedBuf)
  ) {
    return {
      authorized: false,
      response: apiError('FORBIDDEN', 'Invalid administrative authentication token.', 403)
    };
  }

  return { authorized: true };
}

/**
 * In-memory sliding-window rate limiter keyed by client IP and route bucket.
 */
const rateBuckets = new Map<string, { timestamps: number[] }>();

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip')?.trim() || '127.0.0.1';
}

export function checkRateLimit(
  request: NextRequest,
  bucketName: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSec?: number; remaining: number } {
  const ip = getClientIp(request);
  const key = `${bucketName}:${ip}`;
  const now = Date.now();
  const cutoff = now - windowMs;

  let entry = rateBuckets.get(key);
  if (!entry) {
    entry = { timestamps: [] };
    rateBuckets.set(key, entry);
  }

  entry.timestamps = entry.timestamps.filter(ts => ts > cutoff);
  if (entry.timestamps.length >= maxRequests) {
    const oldest = entry.timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    return { allowed: false, retryAfterSec, remaining: 0 };
  }

  entry.timestamps.push(now);

  // Prevent unbounded growth under synthetic traffic
  if (rateBuckets.size > 2000) {
    for (const [k, v] of rateBuckets.entries()) {
      if (v.timestamps.length === 0 || v.timestamps[v.timestamps.length - 1] < cutoff) {
        rateBuckets.delete(k);
      }
    }
  }

  return { allowed: true, remaining: Math.max(0, maxRequests - entry.timestamps.length) };
}

export function resetRateLimitForTests(): void {
  rateBuckets.clear();
}

/**
 * Strict Image Upload Validator:
 * Validates file size, allowed MIME type, allowed file extension, and magic-byte header signature.
 * Explicitly blocks SVG, HTML, scripts, and disguised payloads.
 */
export const MAX_POSTER_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp'
]);

const ALLOWED_IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

export interface ImageValidationResult {
  valid: boolean;
  detectedFormat?: 'jpeg' | 'png' | 'webp';
  code?: string;
  reason?: string;
}

export function detectImageMagicBytes(bytes: Uint8Array): 'jpeg' | 'png' | 'webp' | null {
  if (bytes.length < 12) return null;

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'jpeg';
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return 'png';
  }
  // WEBP: "RIFF" .... "WEBP"
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return 'webp';
  }

  return null;
}

export function validatePosterImageUpload(params: {
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  bytes: Uint8Array;
}): ImageValidationResult {
  const { fileName, mimeType, sizeBytes, bytes } = params;

  if (!sizeBytes || sizeBytes <= 0 || bytes.length === 0) {
    return {
      valid: false,
      code: 'EMPTY_FILE',
      reason: 'Uploaded image file is empty.'
    };
  }

  if (sizeBytes > MAX_POSTER_UPLOAD_BYTES || bytes.length > MAX_POSTER_UPLOAD_BYTES) {
    return {
      valid: false,
      code: 'FILE_TOO_LARGE',
      reason: `Image exceeds the maximum allowed size of ${Math.round(MAX_POSTER_UPLOAD_BYTES / (1024 * 1024))} MB.`
    };
  }

  const normalizedMime = (mimeType || '').toLowerCase().trim();
  if (!ALLOWED_IMAGE_MIME_TYPES.has(normalizedMime)) {
    return {
      valid: false,
      code: 'UNSUPPORTED_MEDIA_TYPE',
      reason: `Unsupported MIME type "${normalizedMime || 'unknown'}". Only JPEG, PNG, and WebP poster images are accepted.`
    };
  }

  const dotIdx = fileName.lastIndexOf('.');
  const ext = dotIdx >= 0 ? fileName.slice(dotIdx).toLowerCase() : '';
  if (!ALLOWED_IMAGE_EXTENSIONS.has(ext)) {
    return {
      valid: false,
      code: 'UNSUPPORTED_FILE_EXTENSION',
      reason: `Unsupported file extension "${ext || 'none'}". Only .jpg, .jpeg, .png, and .webp files are accepted.`
    };
  }

  const magicFormat = detectImageMagicBytes(bytes);
  if (!magicFormat) {
    return {
      valid: false,
      code: 'INVALID_IMAGE_SIGNATURE',
      reason: 'File content does not match a valid JPEG, PNG, or WebP binary signature.'
    };
  }

  // Ensure MIME family agrees with magic bytes
  const mimeFormat =
    normalizedMime === 'image/png'
      ? 'png'
      : normalizedMime === 'image/webp'
      ? 'webp'
      : 'jpeg';
  if (mimeFormat !== magicFormat) {
    return {
      valid: false,
      code: 'MIME_SIGNATURE_MISMATCH',
      reason: `Declared MIME type (${normalizedMime}) does not match the actual binary image signature (${magicFormat}).`
    };
  }

  return {
    valid: true,
    detectedFormat: magicFormat
  };
}

/**
 * Validates external URLs for safe public browsing (blocks javascript:, data:, file:,
 * loopback, and RFC-1918 private network addresses to prevent XSS & SSRF).
 */
export function isSafePublicHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host.endsWith('.local') ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host === '169.254.169.254'
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}
