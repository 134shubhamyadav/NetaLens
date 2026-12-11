import { describe, expect, test, beforeEach, afterEach } from 'bun:test';
import { NextRequest } from 'next/server';
import {
  ALL_POLITICIANS,
  MUNICIPAL_CORPORATIONS_INDIA,
  URBAN_LOCAL_BODIES_DIRECTORY,
  getPoliticianBySlug,
  matchesDistrictFilter,
  matchesPoliticianSearch,
  tokenizeSearchQuery
} from '@/data/allIndiaRegistry';
import { PAN_INDIA_POLITICIANS } from '@/data/allIndiaPoliticians';
import { ALL_INDIA_ACTIVITIES } from '@/data/allIndiaActivities';
import {
  SOURCE_REGISTRY,
  extractVerifiedFacts,
  isGenericPortalUrl
} from '@/data/sourceRegistry';
import {
  MAX_POSTER_UPLOAD_BYTES,
  isSafePublicHttpUrl,
  resetRateLimitForTests,
  validatePosterImageUpload
} from '@/lib/apiSecurity';
import {
  POST as scanPosterPost,
  matchPoliticianFromPosterText
} from '@/app/api/v1/scan/poster/route';
import { POST as triggerIngestionPost } from '@/app/api/v1/ingestion/trigger/route';
import { GET as healthGet } from '@/app/api/v1/health/route';

// Minimal valid 1x1 PNG header + body (>= 12 bytes)
const VALID_PNG_BYTES = new Uint8Array([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
  0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52
]);

describe('Phase 3 — Data Integrity & Zero-Fabrication Guarantees', () => {
  test('never artificially splits spouse assets 55%/45% in pan-India profiles', () => {
    const naidu = PAN_INDIA_POLITICIANS.find(p => p.slug === 'n-chandrababu-naidu');
    expect(naidu).toBeDefined();
    expect(naidu!.finances.movableAssetsSpouse.value).toBeNull();
    expect(naidu!.finances.immovableAssetsSpouse.value).toBeNull();
    expect(naidu!.finances.movableAssetsSpouse.state).toBe('NOT_REPORTED_BY_SOURCE');
    expect(naidu!.finances.movableAssetsSpouse.verificationStatus).toBe('UNVERIFIED');
    // Combined spouse total is preserved honestly
    expect(naidu!.finances.totalAssetsSpouse?.value).toBeGreaterThan(0);
  });

  test('never coerces unavailable spouse liabilities to DECLARED_ZERO', () => {
    for (const pol of PAN_INDIA_POLITICIANS) {
      if (pol.finances.totalAssetsSpouse && pol.finances.totalAssetsSpouse.value !== null) {
        expect(pol.finances.totalLiabilitiesSpouse.value).toBeNull();
        expect(pol.finances.totalLiabilitiesSpouse.state).toBe('NOT_REPORTED_BY_SOURCE');
        expect(pol.finances.totalLiabilitiesSpouse.formattedDisplay).not.toContain('Declared Nil');
      }
    }
  });

  test('never fabricates missing legislative metrics or coerces missing bills to DECLARED_ZERO', () => {
    const missingAttendanceProfiles = PAN_INDIA_POLITICIANS.filter(
      p => p.legislative?.attendancePercentage.state === 'NOT_REPORTED_BY_SOURCE'
    );
    expect(missingAttendanceProfiles.length).toBeGreaterThan(0);
    for (const p of missingAttendanceProfiles) {
      expect(p.legislative!.attendancePercentage.value).toBeNull();
      expect(p.legislative!.attendancePercentage.verificationStatus).toBe('UNVERIFIED');
    }

    const vsProfiles = PAN_INDIA_POLITICIANS.filter(p => p.constituencyType === 'Vidhan Sabha');
    for (const p of vsProfiles) {
      if (p.legislative?.privateMemberBills.value === null) {
        expect(p.legislative.privateMemberBills.state).toBe('NOT_REPORTED_BY_SOURCE');
        expect(p.legislative.privateMemberBills.verificationStatus).toBe('UNVERIFIED');
      }
    }
  });

  test('never substitutes stateName for missing districts in constitutional roster', () => {
    const missingDistrictConstRows = ALL_POLITICIANS.filter(
      p => p.id.startsWith('const-') && p.districtName === ''
    );
    expect(missingDistrictConstRows.length).toBeGreaterThan(1000);
  });

  test('flags vacant seats, placeholder MLA seats, and expired 2020-2025 Nagarsevak cycles honestly', () => {
    const vacant = ALL_POLITICIANS.filter(p => p.recordStatus === 'VACANT');
    const placeholders = ALL_POLITICIANS.filter(p => p.recordStatus === 'PLACEHOLDER_UNVERIFIED');
    const historical = ALL_POLITICIANS.filter(p => p.recordStatus === 'HISTORICAL_TERM_ENDED');

    expect(vacant.length).toBe(45);
    expect(placeholders.length).toBe(10);
    expect(vacant.length + placeholders.length).toBe(55);
    for (const p of placeholders) {
      expect(p.profileVerificationStatus).toBe('UNVERIFIED');
    }
    expect(historical.length).toBeGreaterThanOrEqual(100);
    for (const h of historical) {
      expect(h.profileVerificationStatus).toBe('OUTDATED');
      expect(h.termCycleNote).toBeTruthy();
    }
  });

  test('ULB directory & Municipal Corporations are clean, null-safe, and reconciled 1:1', () => {
    const ulbCorps = URBAN_LOCAL_BODIES_DIRECTORY.filter(u => u.type === 'Municipal Corporation');
    expect(ulbCorps.length).toBe(MUNICIPAL_CORPORATIONS_INDIA.length);
    expect(MUNICIPAL_CORPORATIONS_INDIA.length).toBe(288);

    // Zero malformed header rows or zero-ward placeholders
    for (const u of URBAN_LOCAL_BODIES_DIRECTORY) {
      expect(u.name.toLowerCase()).not.toBe('municipal corporations');
      expect(u.name.toLowerCase()).not.toBe('municipalcorporations');
      expect(u.name.toLowerCase()).not.toBe('nagar panchayat');
      expect(u.district.toLowerCase()).not.toBe('district');
      if (u.wards !== null) {
        expect(u.wards).toBeGreaterThan(0);
      }
      if (u.lastElection) {
        expect(u.lastElection).not.toContain('2027');
        expect(u.lastElection.toUpperCase()).not.toBe('TBD');
      }
    }
  });

  test('generic portal URL activity claims are not falsely marked VERIFIED', () => {
    for (const act of ALL_INDIA_ACTIVITIES) {
      if (isGenericPortalUrl(act.source_url)) {
        expect(act.verification_status).not.toBe('VERIFIED');
      }
    }
  });
});

describe('Phase 4 — Field-Level Provenance & Source Registry', () => {
  test('SourceRegistry separates primary government portals from secondary trackers', () => {
    expect(SOURCE_REGISTRY.ECI_AFFIDAVIT_PORTAL.sourceType).toBe('primary');
    expect(SOURCE_REGISTRY.DIGITAL_SANSAD_LS.sourceType).toBe('primary');
    expect(SOURCE_REGISTRY.PRS_MP_TRACK.sourceType).toBe('secondary');
    expect(SOURCE_REGISTRY.PRS_MP_TRACK.commercialUseAllowed).toBe(false);
  });

  test('extractVerifiedFacts produces structured facts and flags unavailable fields accurately', () => {
    const profile = getPoliticianBySlug('n-chandrababu-naidu');
    expect(profile).toBeDefined();
    const facts = extractVerifiedFacts(profile!);
    expect(facts.length).toBeGreaterThan(10);

    const spouseLiabFact = facts.find(f => f.field === 'finances.totalLiabilitiesSpouse');
    expect(spouseLiabFact).toBeDefined();
    expect(spouseLiabFact!.value).toBeNull();
    expect(spouseLiabFact!.verificationStatus).toBe('unavailable');
  });
});

describe('Phase 5 & 6 — Poster Scanner Security, Upload Validation & Honesty', () => {
  const originalGeminiKey = process.env.GEMINI_API_KEY;

  beforeEach(() => {
    resetRateLimitForTests();
    delete process.env.GEMINI_API_KEY;
  });

  afterEach(() => {
    if (originalGeminiKey !== undefined) {
      process.env.GEMINI_API_KEY = originalGeminiKey;
    } else {
      delete process.env.GEMINI_API_KEY;
    }
  });

  test('validates image magic bytes and rejects SVG, disguised HTML, and oversized uploads', () => {
    const okPng = validatePosterImageUpload({
      fileName: 'poster.png',
      mimeType: 'image/png',
      sizeBytes: VALID_PNG_BYTES.length,
      bytes: VALID_PNG_BYTES
    });
    expect(okPng.valid).toBe(true);
    expect(okPng.detectedFormat).toBe('png');

    const svgBytes = new TextEncoder().encode('<svg onload="alert(1)"></svg>');
    const badSvg = validatePosterImageUpload({
      fileName: 'poster.svg',
      mimeType: 'image/svg+xml',
      sizeBytes: svgBytes.length,
      bytes: svgBytes
    });
    expect(badSvg.valid).toBe(false);
    expect(badSvg.code).toBe('UNSUPPORTED_MEDIA_TYPE');

    const fakeJpgBytes = new TextEncoder().encode('<html><script>alert(1)</script></html>');
    const disguisedHtml = validatePosterImageUpload({
      fileName: 'narendra-modi.jpg',
      mimeType: 'image/jpeg',
      sizeBytes: fakeJpgBytes.length,
      bytes: fakeJpgBytes
    });
    expect(disguisedHtml.valid).toBe(false);
    expect(disguisedHtml.code).toBe('INVALID_IMAGE_SIGNATURE');

    const tooLarge = validatePosterImageUpload({
      fileName: 'huge.png',
      mimeType: 'image/png',
      sizeBytes: MAX_POSTER_UPLOAD_BYTES + 1,
      bytes: VALID_PNG_BYTES
    });
    expect(tooLarge.valid).toBe(false);
    expect(tooLarge.code).toBe('FILE_TOO_LARGE');
  });

  test('NEVER uses misleading filename (narendra-modi.png) to match a politician or return default fallback', async () => {
    const fd = new FormData();
    const misleadingFile = new File([VALID_PNG_BYTES], 'narendra-modi-varanasi-bjp.png', {
      type: 'image/png'
    });
    fd.append('file', misleadingFile);

    const req = new NextRequest('http://localhost:3000/api/v1/scan/poster', {
      method: 'POST',
      body: fd
    });
    const res = await scanPosterPost(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.success).toBe(true);
    expect(data.status).toBe('UNABLE_TO_IDENTIFY');
    expect(data.guardrail_passed).toBe(false);
    expect(data.matched_politician).toBeNull();
    expect(data.candidate_suggestions).toEqual([]);
  });

  test('rejects disguised HTML file uploaded as .jpg with HTTP 400', async () => {
    const fd = new FormData();
    const fakeJpg = new File(
      [new TextEncoder().encode('<html>not a jpeg</html>')],
      'poster.jpg',
      { type: 'image/jpeg' }
    );
    fd.append('file', fakeJpg);

    const req = new NextRequest('http://localhost:3000/api/v1/scan/poster', {
      method: 'POST',
      body: fd
    });
    const res = await scanPosterPost(req);
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.success).toBe(false);
    expect(data.error.code).toBe('INVALID_IMAGE_SIGNATURE');
  });

  test('resolves explicit poster text accurately and requires confirmation on ambiguous surname', () => {
    const exact = matchPoliticianFromPosterText('Devendra Fadnavis BJP Nagpur South West');
    expect(exact.status).toBe('MATCHED');
    expect(exact.matchedPolitician?.slug).toBe('devendra-fadnavis');

    const ambiguous = matchPoliticianFromPosterText('Patil');
    expect(ambiguous.status).not.toBe('MATCHED');
    expect(ambiguous.matchedPolitician).toBeNull();

    const empty = matchPoliticianFromPosterText('Vote for development India');
    expect(empty.status).toBe('UNABLE_TO_IDENTIFY');
    expect(empty.matchedPolitician).toBeNull();
    expect(empty.suggestions).toEqual([]);
  });
});

describe('Phase 5 — API Auth Hardening, SSRF Protection & Search Accuracy', () => {
  const originalAdminToken = process.env.NETALENS_ADMIN_TOKEN;

  beforeEach(() => {
    resetRateLimitForTests();
  });

  afterEach(() => {
    if (originalAdminToken !== undefined) {
      process.env.NETALENS_ADMIN_TOKEN = originalAdminToken;
    } else {
      delete process.env.NETALENS_ADMIN_TOKEN;
    }
  });

  test('POST /api/v1/ingestion/trigger fails closed without token and enforces constant-time Bearer auth', async () => {
    delete process.env.NETALENS_ADMIN_TOKEN;
    const reqUnconfigured = new NextRequest('http://localhost:3000/api/v1/ingestion/trigger', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ worker_name: 'ALL' })
    });
    const res503 = await triggerIngestionPost(reqUnconfigured);
    expect(res503.status).toBe(503);

    process.env.NETALENS_ADMIN_TOKEN = 'test-ephemeral-admin-token-98765';

    const reqNoHeader = new NextRequest('http://localhost:3000/api/v1/ingestion/trigger', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ worker_name: 'ALL' })
    });
    const res401 = await triggerIngestionPost(reqNoHeader);
    expect(res401.status).toBe(401);

    const reqWrongToken = new NextRequest('http://localhost:3000/api/v1/ingestion/trigger', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: 'Bearer wrong-token'
      },
      body: JSON.stringify({ worker_name: 'ALL' })
    });
    const res403 = await triggerIngestionPost(reqWrongToken);
    expect(res403.status).toBe(403);

    const reqValidToken = new NextRequest('http://localhost:3000/api/v1/ingestion/trigger', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: 'Bearer test-ephemeral-admin-token-98765'
      },
      body: JSON.stringify({ worker_name: 'ECI_AFFIDAVIT_AUDIT' })
    });
    const res202 = await triggerIngestionPost(reqValidToken);
    expect(res202.status).toBe(202);
  });

  test('isSafePublicHttpUrl blocks javascript:, data:, localhost, and cloud metadata SSRF targets', () => {
    expect(isSafePublicHttpUrl('https://affidavit.eci.gov.in/')).toBe(true);
    expect(isSafePublicHttpUrl('javascript:alert(1)')).toBe(false);
    expect(isSafePublicHttpUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafePublicHttpUrl('http://127.0.0.1:8000/admin')).toBe(false);
    expect(isSafePublicHttpUrl('http://169.254.169.254/latest/meta-data/')).toBe(false);
    expect(isSafePublicHttpUrl('http://10.0.0.5/internal')).toBe(false);
  });

  test('health endpoint reports status ok without leaking environment secrets', async () => {
    const res = await healthGet();
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.status).toBe('ok');
    expect(body.capabilities.static_registry_loaded).toBe(true);
    expect(JSON.stringify(body)).not.toContain('test-ephemeral-admin-token');
  });

  test('multi-token search and canonical district matching resolve accurately', () => {
    const tokens = tokenizeSearchQuery('devendra fadnavis');
    const hits = ALL_POLITICIANS.filter(p => matchesPoliticianSearch(p, tokens));
    expect(hits.some(p => p.slug === 'devendra-fadnavis')).toBe(true);

    const mumbaiHits = ALL_POLITICIANS.filter(
      p => p.stateName === 'Maharashtra' && matchesDistrictFilter(p, 'Mumbai City & Suburban')
    );
    expect(mumbaiHits.length).toBeGreaterThan(200);
  });
});
