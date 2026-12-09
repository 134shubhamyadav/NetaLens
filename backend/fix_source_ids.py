import sqlite3

conn = sqlite3.connect('backend/netalens.db')
c = conn.cursor()
c.execute("UPDATE political_activities SET source_id = '793abff6a7984c38ad71d78d6de988f4' WHERE source_id = 'src-2026-official'")
conn.commit()
print("Fixed invalid source_id rows:", c.rowcount)
conn.close()
