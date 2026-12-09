import { NextRequest, NextResponse } from 'next/server';
import {
  findStateByNameOrSlug,
  getConstituencyBySlug,
  getPoliticiansByState,
  getPoliticiansForConstituency
} from '@/data/allIndiaRegistry';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const constituency = getConstituencyBySlug(slug);

  if (!constituency) {
    return NextResponse.json(
      { error: `Constituency '${slug}' not found in the All-India Electoral Registry.` },
      { status: 404 }
    );
  }

  const directLeaders = getPoliticiansForConstituency(constituency);
  const stateObj = constituency.stateName
    ? findStateByNameOrSlug(constituency.stateName)
    : undefined;
  const stateLeaders = constituency.stateName
    ? getPoliticiansByState(constituency.stateName).filter(
        p => !directLeaders.some(d => d.slug === p.slug)
      )
    : [];

  return NextResponse.json({
    id: constituency.slug,
    slug: constituency.slug,
    name: constituency.name,
    seat_type: constituency.type,
    constituency_number: constituency.seatNumber || null,
    state_name: constituency.stateName || 'India',
    district_name: constituency.districtName || constituency.name,
    city_or_place: constituency.cityOrPlace || constituency.name,
    reservation_status: constituency.reservationStatus || 'General',
    key_areas: constituency.keyAreas,
    voter_count_estimate: constituency.voterCountEstimate,
    candidates_count: Math.max(constituency.candidatesCount, directLeaders.length),
    prominent_candidates: constituency.prominentCandidates,
    state_summary: stateObj
      ? {
          code: stateObj.code,
          name: stateObj.name,
          nativeName: stateObj.nativeName,
          capital: stateObj.capital,
          region: stateObj.region,
          lokSabhaSeats: stateObj.lokSabhaSeats,
          vidhanSabhaSeats: stateObj.vidhanSabhaSeats,
          totalDistricts: stateObj.totalDistricts
        }
      : null,
    politicians: directLeaders,
    nearby_state_leaders: stateLeaders.slice(0, 6)
  });
}
