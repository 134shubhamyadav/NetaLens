import { NextRequest, NextResponse } from 'next/server';
import { getPoliticianBySlug } from '@/data/allIndiaRegistry';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const c1 = searchParams.get('c1');
  const c2 = searchParams.get('c2');

  if (!c1 || !c2) {
    return NextResponse.json(
      { error: 'Both c1 and c2 politician slugs are required for comparison.' },
      { status: 400 }
    );
  }

  const p1 = getPoliticianBySlug(c1);
  const p2 = getPoliticianBySlug(c2);

  if (!p1 || !p2) {
    return NextResponse.json(
      { error: 'One or both candidate slugs could not be found in the All-India Registry.' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    candidate_1: p1,
    candidate_2: p2,
    neutrality_notice:
      'Zero Winner Rule: NetaLens presents objective sworn affidavit metrics side by side without subjective ratings, grades, or electoral endorsements.'
  });
}
