import { NextRequest, NextResponse } from 'next/server';
import { ALL_ACTIVITIES } from '@/data/allIndiaRegistry';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const limitParam = Number(searchParams.get('limit') || '30');
  const limit = Number.isFinite(limitParam) && limitParam > 0 ? Math.min(limitParam, 100) : 30;

  let list = ALL_ACTIVITIES;
  if (category && category !== 'ALL') {
    const cat = category.toUpperCase();
    list = list.filter(a => a.category.toUpperCase() === cat);
  }

  return NextResponse.json(list.slice(0, limit));
}
