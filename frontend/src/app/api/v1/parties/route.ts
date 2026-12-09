import { NextResponse } from 'next/server';
import { ALL_PARTIES, getPoliticiansForParty } from '@/data/allIndiaRegistry';

export async function GET() {
  const enriched = ALL_PARTIES.map(party => {
    const members = getPoliticiansForParty(party);
    return {
      ...party,
      indexed_leaders_count: members.length,
      states_represented: Array.from(new Set(members.map(m => m.stateName).filter(Boolean)))
    };
  });

  return NextResponse.json(enriched);
}
