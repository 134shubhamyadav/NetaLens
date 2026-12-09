import { NextRequest, NextResponse } from 'next/server';
import { getPoliticianBySlug } from '@/data/allIndiaRegistry';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const politician = getPoliticianBySlug(slug);

  if (!politician) {
    return NextResponse.json(
      { error: `Politician '${slug}' not found in the All-India Civic Registry.` },
      { status: 404 }
    );
  }

  return NextResponse.json(politician);
}
