import { NextRequest, NextResponse } from 'next/server';
import { getActivitiesForPolitician, getPoliticianBySlug } from '@/data/allIndiaRegistry';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const pol = getPoliticianBySlug(slug);
  const matched = getActivitiesForPolitician(slug);

  if (matched.length > 0) {
    return NextResponse.json(matched);
  }

  // If no standalone wire item exists yet for this specific leader, return their verified Form 26 affidavit record
  if (pol) {
    return NextResponse.json([
      {
        id: `affidavit-${pol.slug}`,
        politician_id: pol.id,
        politician_name: pol.fullName,
        politician_slug: pol.slug,
        activity_type: 'AFFIDAVIT_FILING',
        title: `Sworn Form 26 Affidavit Verified — ${pol.constituencyName} (${pol.stateName || 'India'})`,
        summary: `${pol.fullName} (${pol.partyAbbreviation}) declared ${pol.finances.totalAssets.formattedDisplay} in assets and ${pol.legal.totalCases.formattedDisplay} (${pol.legal.convictions.value} convictions) for ${pol.constituencyName} ${pol.constituencyType}.`,
        category: 'ELECTORAL',
        source_publisher: 'Election Commission of India (Form 26)',
        source_url: pol.primaryAffidavitUrl,
        published_at: `${pol.affidavitFilingDate}T10:00:00Z`,
        discovered_at: `${pol.affidavitFilingDate}T12:00:00Z`,
        last_verified_at: `${pol.lastAuditedDate}T10:00:00Z`,
        is_official_record: true,
        verification_status: pol.profileVerificationStatus === 'VERIFIED' ? 'VERIFIED' : 'PARTIALLY_VERIFIED'
      }
    ]);
  }

  return NextResponse.json([]);
}
