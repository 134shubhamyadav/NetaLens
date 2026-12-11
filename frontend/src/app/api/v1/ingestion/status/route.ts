import { NextResponse } from 'next/server';
import { getAllIndiaStats } from '@/data/allIndiaRegistry';

const SNAPSHOT_PUBLISHED_AT = '2026-12-08T00:00:00.000Z';

export async function GET() {
  const stats = getAllIndiaStats();
  return NextResponse.json({
    status: 'STATIC_SNAPSHOT_READY',
    mode: 'CURATED_STATIC_REGISTRY',
    total_activities: stats.totalActivities,
    total_activities_ingested: stats.totalActivities,
    total_politicians_tracked: stats.totalPoliticians,
    total_states_and_uts: stats.totalJurisdictions,
    total_districts_mapped: stats.totalDistrictsAllIndia,
    total_constituencies_indexed: stats.totalConstituenciesIndexed,
    pending_review_queue: 0,
    last_sync_at: SNAPSHOT_PUBLISHED_AT,
    snapshot_disclaimer:
      'Public read endpoints serve audited local snapshots. Live write/ingestion triggers require server-side administrative authentication.',
    workers: [
      {
        worker_name: 'eci_affidavit_snapshot_registry',
        source_type: 'OFFICIAL_ECI_FORM26',
        status: 'PARTIALLY_VERIFIED',
        records_synced: stats.totalPoliticians,
        coverage: '28 States & 8 Union Territories (portal-level Form 26 links)'
      },
      {
        worker_name: 'sansad_constitutional_roster',
        source_type: 'DIGITAL_SANSAD_PARLIAMENT',
        status: 'PARTIALLY_VERIFIED',
        records_synced: 776,
        coverage: '543 Lok Sabha + 233 Elected Rajya Sabha seats (includes vacant seat flags)'
      },
      {
        worker_name: 'state_legislature_roster',
        source_type: 'NEVA_AND_STATE_PORTALS',
        status: 'PARTIALLY_VERIFIED',
        records_synced: 4549,
        coverage: '4,123 MLA + 426 MLC sanctioned seats (missing districts preserved honestly as blank)'
      },
      {
        worker_name: 'sec_urban_local_bodies_roster',
        source_type: 'MOHUA_AND_SEC_ROLLS',
        status: 'PARTIAL_COVERAGE',
        records_synced: stats.categoryCounts.NAGARSEVAK,
        coverage: 'Named ULB directory & multi-cycle SEC rolls (expired 2020–2025 terms flagged OUTDATED)'
      }
    ]
  });
}
