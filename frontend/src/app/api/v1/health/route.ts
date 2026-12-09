import { NextResponse } from 'next/server';
import { getAllIndiaStats } from '@/data/allIndiaRegistry';

export async function GET() {
  const stats = getAllIndiaStats();
  return NextResponse.json({
    status: 'ok',
    service: 'NetaLens All-India Civic Intelligence API',
    coverage: '28 States & 8 Union Territories',
    ai_configured: Boolean(process.env.GEMINI_API_KEY),
    stats
  });
}
