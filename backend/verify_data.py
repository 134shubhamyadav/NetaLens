import sqlite3

conn = sqlite3.connect("netalens.db")
cursor = conn.cursor()

print("--- VERIFYING PILOT POLITICIANS ---")
cursor.execute("SELECT id, slug, full_name_en, is_active_politician FROM politicians")
politicians = cursor.fetchall()
for p in politicians:
    print(f"Politician: {p[1]} | Name: {p[2]} | Active: {p[3]}")

print("\n--- VERIFYING FINANCIAL DISCLOSURES ---")
cursor.execute("""
    SELECT p.slug, fm.owner_type, fm.category, fm.amount, fm.integrity_state
    FROM financial_metrics fm
    JOIN financial_disclosures fd ON fm.disclosure_id = fd.id
    JOIN affidavits a ON fd.affidavit_id = a.id
    JOIN election_candidacies ec ON a.candidacy_id = ec.id
    JOIN politicians p ON ec.politician_id = p.id
    WHERE fm.category IN ('TOTAL_ASSETS', 'LIABILITY')
""")
for f in cursor.fetchall():
    print(f"[{f[0]}] {f[1]} {f[2]}: {f[3]} ({f[4]})")

print("\n--- VERIFYING CRIMINAL CASES ---")
cursor.execute("""
    SELECT p.slug, count(cc.id)
    FROM politicians p
    LEFT JOIN election_candidacies ec ON p.id = ec.politician_id
    LEFT JOIN affidavits a ON ec.id = a.candidacy_id
    LEFT JOIN criminal_cases cc ON a.id = cc.affidavit_id
    GROUP BY p.slug
""")
for c in cursor.fetchall():
    print(f"[{c[0]}] Criminal Cases Declared: {c[1]}")

conn.close()
