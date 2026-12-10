import { NextRequest, NextResponse } from 'next/server';
import { NATIONAL_REPRESENTATIVES_2026 } from '@/data/nationalRepresentativesData';
import { getCategoryCounts, getPoliticiansByCategory } from '@/data/allIndiaRegistry';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tier = searchParams.get('tier');
  const includePersons = searchParams.get('include_persons') === 'true';
  const categoryCounts = getCategoryCounts();

  const enrichCategory = (c: (typeof NATIONAL_REPRESENTATIVES_2026.categories)[number]) => ({
    ...c,
    verifiedIndexedPersons: categoryCounts[c.categoryKey] || 0,
    ...(includePersons
      ? {
          verifiedPersons: getPoliticiansByCategory(c.categoryKey).map(p => ({
            slug: p.slug,
            fullName: p.fullName,
            partyAbbreviation: p.partyAbbreviation,
            constituencyName: p.constituencyName,
            stateName: p.stateName,
            currentDesignation: p.currentDesignation,
            sourceUrl: p.primaryAffidavitUrl
          }))
        }
      : {})
  });

  if (tier && tier !== 'ALL') {
    const filteredCategories = NATIONAL_REPRESENTATIVES_2026.categories
      .filter(c => c.tierLevel.toLowerCase() === tier.toLowerCase())
      .map(enrichCategory);
    const filteredBreakdown = NATIONAL_REPRESENTATIVES_2026.breakdownByCategory.filter(
      b => b.tierLevel.toLowerCase() === tier.toLowerCase()
    );

    return NextResponse.json({
      ...NATIONAL_REPRESENTATIVES_2026,
      filteredTier: tier,
      verifiedCategoryCounts: categoryCounts,
      categories: filteredCategories,
      breakdownByCategory: filteredBreakdown
    });
  }

  return NextResponse.json({
    ...NATIONAL_REPRESENTATIVES_2026,
    verifiedCategoryCounts: categoryCounts,
    categories: NATIONAL_REPRESENTATIVES_2026.categories.map(enrichCategory)
  });
}
