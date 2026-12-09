import sqlite3

conn = sqlite3.connect('backend/netalens.db')
c = conn.cursor()
tables = [t[0] for t in c.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()]
print("Tables:", tables)

# In netalens.db, table is political_parties
party_table = "political_parties" if "political_parties" in tables else "parties"
print("Using party table:", party_table)

shs = c.execute(f"SELECT id, name, abbreviation FROM {party_table} WHERE abbreviation LIKE '%SHS%'").fetchone()
print("SHS party:", shs)

patil = c.execute("SELECT id, full_name_en, slug FROM politicians WHERE slug = 'sanjay-dina-patil'").fetchone()
print("Patil:", patil)

if shs and patil:
    shs_id = shs[0]
    patil_id = patil[0]
    
    cand_table = "election_candidacies" if "election_candidacies" in tables else "candidacies"
    c.execute(f"UPDATE {cand_table} SET party_id = ? WHERE politician_id = ?", (shs_id, patil_id))
    print(f"Updated {cand_table}:", c.rowcount)

conn.commit()
conn.close()
print("Done updating Patil to SHS!")
