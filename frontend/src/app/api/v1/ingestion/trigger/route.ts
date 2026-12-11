import { NextRequest, NextResponse } from 'next/server';
import { apiError, checkRateLimit, verifyAdminAuthorization } from '@/lib/apiSecurity';

const ALLOWED_WORKERS = new Set([
  'ALL',
  'ECI_AFFIDAVIT_AUDIT',
  'SANSAD_ROSTER_SYNC',
  'STATE_LEGISLATURE_SYNC',
  'SEC_ULB_SYNC'
]);

/**
 * Protected Administrative Ingestion Trigger Endpoint.
 * Requires valid Bearer token matching server-side process.env.NETALENS_ADMIN_TOKEN.
 */
export async function POST(request: NextRequest) {
  const rl = checkRateLimit(request, 'ingestion-trigger', 10, 60_000);
  if (!rl.allowed) {
    return apiError(
      'RATE_LIMIT_EXCEEDED',
      'Too many ingestion trigger requests.',
      429,
      { retry_after_seconds: rl.retryAfterSec },
      { 'Retry-After': String(rl.retryAfterSec || 60) }
    );
  }

  const auth = verifyAdminAuthorization(request);
  if (!auth.authorized && auth.response) {
    return auth.response;
  }

  let workerName = 'ALL';
  try {
    const body = await request.json().catch(() => ({}));
    if (body && typeof body.worker_name === 'string' && body.worker_name.trim()) {
      workerName = body.worker_name.trim().toUpperCase();
    }
  } catch {
    return apiError('INVALID_JSON', 'Request body must be valid JSON.', 400);
  }

  if (!ALLOWED_WORKERS.has(workerName)) {
    return apiError(
      'INVALID_WORKER_NAME',
      `Unknown worker "${workerName}". Allowed values: ${Array.from(ALLOWED_WORKERS).join(', ')}.`,
      400
    );
  }

  return NextResponse.json(
    {
      success: true,
      status: 'ACCEPTED_DRY_RUN',
      worker_name: workerName,
      requested_at: new Date().toISOString(),
      message:
        'Administrative authentication verified. Offline ingestion pipelines run via reproducible Python scripts (scripts/audit_data_quality.py) rather than mutating bundled static snapshots at runtime.'
    },
    { status: 202 }
  );
}
