import { NextResponse } from 'next/server';
import { getAllIndiaStats } from '@/data/allIndiaRegistry';

export async function GET() {
  const stats = getAllIndiaStats();
  return NextResponse.json({
    status: 'ok',
    version: '1.1.0',
    service: 'NetaLens All-India Civic Intelligence API',
    coverage: '28 States & 8 Union Territories',
    capabilities: {
      vision_ocr_configured: Boolean(process.env.GEMINI_API_KEY),
      admin_auth_configured: Boolean(process.env.NETALENS_ADMIN_TOKEN),
      static_registry_loaded: stats.totalPoliticians > 0
    },
    stats
  });
}
