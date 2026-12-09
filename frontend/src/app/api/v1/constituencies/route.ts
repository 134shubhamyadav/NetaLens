import { NextRequest, NextResponse } from 'next/server';
import {
  ALL_INDIA_CONSTITUENCIES,
  getPoliticiansForConstituency
} from '@/data/allIndiaRegistry';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const state = searchParams.get('state');
  const seatType = searchParams.get('seat_type');
  const q = searchParams.get('q')?.toLowerCase().trim();

  let list = ALL_INDIA_CONSTITUENCIES;

  if (state && state !== 'ALL') {
    const st = state.toLowerCase();
    list = list.filter(c => (c.stateName || '').toLowerCase() === st);
  }
  if (seatType && seatType !== 'ALL') {
    const typeLower = seatType.toLowerCase().replace(/_/g, ' ');
    list = list.filter(c => c.type.toLowerCase() === typeLower);
  }
  if (q) {
    list = list.filter(
      c =>
        c.name.toLowerCase().includes(q) ||
        (c.stateName || '').toLowerCase().includes(q) ||
        (c.districtName || '').toLowerCase().includes(q) ||
        (c.cityOrPlace || '').toLowerCase().includes(q) ||
        c.keyAreas.some(a => a.toLowerCase().includes(q)) ||
        c.prominentCandidates.some(p => p.toLowerCase().includes(q))
    );
  }

  return NextResponse.json(
    list.map(c => {
      const matched = getPoliticiansForConstituency(c);
      return {
        id: c.slug,
        slug: c.slug,
        name: c.name,
        seat_type: c.type,
        constituency_number: c.seatNumber || null,
        state_name: c.stateName || 'India',
        district_name: c.districtName || c.name,
        city_or_place: c.cityOrPlace || c.name,
        reservation_status: c.reservationStatus || 'General',
        key_areas: c.keyAreas,
        voter_count_estimate: c.voterCountEstimate,
        candidates_count: Math.max(c.candidatesCount, matched.length),
        indexed_leaders_count: matched.length,
        prominent_candidates: c.prominentCandidates
      };
    })
  );
}
