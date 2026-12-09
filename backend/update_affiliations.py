import sqlite3

conn = sqlite3.connect('backend/netalens.db')
c = conn.cursor()
shs = c.execute("SELECT id FROM political_parties WHERE abbreviation LIKE '%SHS%'").fetchone()[0]
patil = c.execute("SELECT id FROM politicians WHERE slug = 'sanjay-dina-patil'").fetchone()[0]

c.execute("UPDATE politician_party_affiliations SET party_id = ? WHERE politician_id = ?", (shs, patil))
print("Updated affiliations:", c.rowcount)
conn.commit()
conn.close()
