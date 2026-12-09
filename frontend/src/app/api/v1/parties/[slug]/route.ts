import { NextRequest, NextResponse } from 'next/server';
import { getPartyBySlug, getPoliticiansForParty } from '@/data/allIndiaRegistry';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const party = getPartyBySlug(slug);

  if (!party) {
    return NextResponse.json(
      { error: `Political party '${slug}' not found in ECI registry.` },
      { status: 404 }
    );
  }

  const members = getPoliticiansForParty(party);

  return NextResponse.json({
    ...party,
    politicians: members.map(m => ({
      id: m.id,
      slug: m.slug,
      full_name: m.fullName,
      vernacular_name: m.vernacularName,
      photo_url: m.photoUrl,
      party_abbreviation: m.partyAbbreviation,
      constituency_name: m.constituencyName,
      constituency_type: m.constituencyType,
      state_name: m.stateName,
      district_name: m.districtName,
      city_or_place: m.cityOrPlace,
      current_designation: m.currentDesignation,
      governance_tier: m.governanceTier,
      total_assets_display: m.finances.totalAssets.formattedDisplay,
      total_cases_count: m.legal.totalCases.value
    }))
  });
}
