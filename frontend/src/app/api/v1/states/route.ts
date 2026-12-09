import { NextRequest, NextResponse } from 'next/server';
import {
  ALL_POLITICIANS,
  ALL_STATES_UTS,
  getAllIndiaStats
} from '@/data/allIndiaRegistry';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const region = searchParams.get('region');
  const type = searchParams.get('type');
  const q = searchParams.get('q')?.toLowerCase().trim();

  let states = ALL_STATES_UTS;

  if (region && region !== 'ALL') {
    states = states.filter(s => s.region.toLowerCase() === region.toLowerCase());
  }
  if (type && type !== 'ALL') {
    states = states.filter(s => s.type.toLowerCase() === type.toLowerCase());
  }
  if (q) {
    states = states.filter(
      s =>
        s.name.toLowerCase().includes(q) ||
        s.nativeName.toLowerCase().includes(q) ||
        s.capital.toLowerCase().includes(q) ||
        s.code.toLowerCase() === q ||
        s.districts.some(
          d =>
            d.name.toLowerCase().includes(q) ||
            d.headquarters.toLowerCase().includes(q) ||
            d.majorCitiesAndPlaces.some(p => p.toLowerCase().includes(q)) ||
            d.lokSabhaSeats.some(seat => seat.toLowerCase().includes(q)) ||
            d.assemblySeatsSample.some(seat => seat.toLowerCase().includes(q))
        )
    );
  }

  const enriched = states.map(state => {
    const representatives = ALL_POLITICIANS.filter(
      p => (p.stateName || '').toLowerCase() === state.name.toLowerCase()
    );
    return {
      ...state,
      indexedLeadersCount: representatives.length,
      featuredLeaders: representatives.slice(0, 4).map(r => ({
        slug: r.slug,
        fullName: r.fullName,
        partyAbbreviation: r.partyAbbreviation,
        constituencyName: r.constituencyName,
        currentDesignation: r.currentDesignation
      }))
    };
  });

  return NextResponse.json({
    total: enriched.length,
    summary: getAllIndiaStats(),
    states: enriched
  });
}
