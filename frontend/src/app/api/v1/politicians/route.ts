import { NextRequest, NextResponse } from 'next/server';
import { ALL_POLITICIANS } from '@/data/allIndiaRegistry';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tier = searchParams.get('tier');
  const state = searchParams.get('state');
  const district = searchParams.get('district');
  const party = searchParams.get('party');
  const seat = searchParams.get('seat');
  const chamber = searchParams.get('chamber');
  const q = searchParams.get('q')?.toLowerCase().trim();

  let list = ALL_POLITICIANS;

  if (tier && tier !== 'ALL') {
    list = list.filter(p => p.governanceTier === tier);
  }
  if (state && state !== 'ALL') {
    const st = state.toLowerCase();
    list = list.filter(p => (p.stateName || '').toLowerCase() === st);
  }
  if (district && district !== 'ALL') {
    const dist = district.toLowerCase();
    list = list.filter(p => (p.districtName || '').toLowerCase() === dist);
  }
  if (party && party !== 'ALL') {
    const pt = party.toLowerCase();
    list = list.filter(
      p => p.partyAbbreviation.toLowerCase() === pt || p.partyName.toLowerCase().includes(pt)
    );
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
    list = list.filter(
      p =>
        p.fullName.toLowerCase().includes(q) ||
        p.vernacularName.toLowerCase().includes(q) ||
        p.constituencyName.toLowerCase().includes(q) ||
        p.partyName.toLowerCase().includes(q) ||
        p.partyAbbreviation.toLowerCase().includes(q) ||
        p.currentDesignation.toLowerCase().includes(q) ||
        (p.stateName || '').toLowerCase().includes(q) ||
        (p.districtName || '').toLowerCase().includes(q) ||
        (p.cityOrPlace || '').toLowerCase().includes(q) ||
        (p.keyAreas || []).some(a => a.toLowerCase().includes(q))
    );
  }

  return NextResponse.json({
    total: list.length,
    items: list
  });
}
