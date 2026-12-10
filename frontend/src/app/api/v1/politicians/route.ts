import { NextRequest, NextResponse } from 'next/server';
import {
  ALL_POLITICIANS,
  getCategoryCounts,
  getRepresentativeCategory,
  matchesDistrictFilter,
  matchesPartyFilter,
  matchesPoliticianSearch,
  tokenizeSearchQuery
} from '@/data/allIndiaRegistry';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tier = searchParams.get('tier');
  const category = searchParams.get('category');
  const state = searchParams.get('state');
  const district = searchParams.get('district');
  const party = searchParams.get('party');
  const seat = searchParams.get('seat');
  const ulb = searchParams.get('ulb');
  const chamber = searchParams.get('chamber');
  const q = searchParams.get('q')?.toLowerCase().trim();

  let list = ALL_POLITICIANS;

  if (tier && tier !== 'ALL') {
    if (tier === 'TIER_3_LOCAL_GRASSROOTS') {
      list = list.filter(
        p =>
          p.governanceTier === 'TIER_3_LOCAL_GRASSROOTS' ||
          p.governanceTier === 'TIER_3_LOCAL_CIVIC'
      );
    } else {
      list = list.filter(p => p.governanceTier === tier);
    }
  }
  if (category && category !== 'ALL') {
    const cat = category.toUpperCase();
    list = list.filter(p => getRepresentativeCategory(p) === cat);
  }
  if (state && state !== 'ALL') {
    const st = state.toLowerCase();
    list = list.filter(p => (p.stateName || '').toLowerCase() === st);
  }
  if (district && district !== 'ALL') {
    list = list.filter(p => matchesDistrictFilter(p, district));
  }
  if (ulb && ulb !== 'ALL') {
    const u = ulb.toLowerCase();
    list = list.filter(
      p =>
        (p.cityOrPlace || '').toLowerCase().includes(u) ||
        p.constituencyName.toLowerCase().includes(u)
    );
  }
  if (party && party !== 'ALL') {
    list = list.filter(p => matchesPartyFilter(p, party));
  }
  if (seat && seat !== 'ALL') {
    const st = seat.toLowerCase();
    list = list.filter(p => p.constituencyName.toLowerCase().includes(st));
  }
  if (chamber && chamber !== 'ALL') {
    const ch = chamber.toLowerCase();
    list = list.filter(p => p.constituencyType.toLowerCase() === ch);
  }
  if (q) {
    const tokens = tokenizeSearchQuery(q);
    if (tokens.length > 0) {
      list = list.filter(p => matchesPoliticianSearch(p, tokens));
    }
  }

  const rawLimit = parseInt(searchParams.get('limit') || '50', 10);
  const rawOffset = parseInt(searchParams.get('offset') || '0', 10);
  const limit = Number.isFinite(rawLimit) ? Math.min(Math.max(rawLimit, 1), 500) : 50;
  const offset = Number.isFinite(rawOffset) ? Math.max(rawOffset, 0) : 0;
  const paginatedItems = list.slice(offset, offset + limit);

  return NextResponse.json({
    total: list.length,
    limit,
    offset,
    count: paginatedItems.length,
    category_counts: getCategoryCounts(),
    items: paginatedItems
  });
}
