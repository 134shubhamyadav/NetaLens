/**
 * NetaLens API Client
 * Connects frontend to the Python FastAPI backend running on port 8000.
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1';

export async function fetchHealth() {
  try {
    const res = await fetch(`${API_BASE_URL}/health`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchBackendPoliticians(tier?: string, q?: string, party?: string, seat?: string) {
  try {
    const params = new URLSearchParams();
    if (tier && tier !== 'ALL') params.append('tier', tier);
    if (q) params.append('q', q);
    if (party && party !== 'ALL') params.append('party', party);
    if (seat && seat !== 'ALL') params.append('seat', seat);
    const res = await fetch(`${API_BASE_URL}/politicians?${params.toString()}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchBackendPolitician(slugOrId: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/politicians/${slugOrId}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchParties() {
  try {
    const res = await fetch(`${API_BASE_URL}/parties`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export async function fetchPartyDetail(slugOrAbbr: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/parties/${encodeURIComponent(slugOrAbbr)}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchConstituencies(state?: string, seatType?: string) {
  try {
    const params = new URLSearchParams();
    if (state) params.append('state', state);
    if (seatType) params.append('seat_type', seatType);
    const res = await fetch(`${API_BASE_URL}/constituencies?${params.toString()}`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export async function fetchConstituencyDetail(idOrName: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/constituencies/${encodeURIComponent(idOrName)}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function explainWithGroq(req: {
  context_type: string;
  target_slug?: string;
  section_code?: string;
  candidate1_slug?: string;
  candidate2_slug?: string;
  user_query?: string;
}) {
  try {
    const res = await fetch(`${API_BASE_URL}/ai/context-explain`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req)
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchBackendComparison(c1: string, c2: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/compare?c1=${encodeURIComponent(c1)}&c2=${encodeURIComponent(c2)}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function scanPosterWithBackend(formData: FormData) {
  try {
    const res = await fetch(`${API_BASE_URL}/scan/poster`, {
      method: 'POST',
      body: formData,
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function explainLegalSection(section: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/explain/legal?section=${encodeURIComponent(section)}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchPoliticianActivities(slugOrId: string) {
  try {
    const res = await fetch(`${API_BASE_URL}/politicians/${encodeURIComponent(slugOrId)}/activities`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export async function fetchRecentActivities(category?: string, limit: number = 20) {
  try {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    params.append('limit', limit.toString());
    const res = await fetch(`${API_BASE_URL}/activities/recent?${params.toString()}`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export async function fetchIngestionStatus() {
  try {
    const res = await fetch(`${API_BASE_URL}/ingestion/status`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function resolvePoliticianEntity(name: string, party?: string, constituency?: string) {
  try {
    const params = new URLSearchParams();
    params.append('name', name);
    if (party) params.append('party', party);
    if (constituency) params.append('constituency', constituency);
    const res = await fetch(`${API_BASE_URL}/activities/resolve-entity?${params.toString()}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
