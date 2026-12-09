import sqlite3

conn = sqlite3.connect("backend/netalens.db")
cursor = conn.cursor()

print("================ ALL POLITICIANS BY TIER ================")
cursor.execute("""
    SELECT p.governance_tier, p.slug, p.full_name_en, pp.abbreviation, rs.name
    FROM politicians p
    LEFT JOIN politician_party_affiliations ppa ON p.id = ppa.politician_id AND ppa.is_current = 1
    LEFT JOIN political_parties pp ON ppa.party_id = pp.id
    LEFT JOIN election_candidacies ec ON p.id = ec.politician_id
    LEFT JOIN representation_seats rs ON ec.seat_id = rs.id
    ORDER BY p.governance_tier ASC, p.full_name_en ASC
""")
rows = cursor.fetchall()
current_tier = None
for tier, slug, name, party, seat in rows:
    if tier != current_tier:
        current_tier = tier
        print(f"\n>>> {tier}:")
    print(f"  • {name} ({party}) - {seat} [{slug}]")

print(f"\nTotal Politicians in Database: {len(rows)}")
conn.close()
