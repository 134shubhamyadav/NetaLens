import sqlite3
import uuid

conn = sqlite3.connect('backend/netalens.db')
cursor = conn.cursor()

# Get all politicians
cursor.execute("SELECT id, slug, full_name_en, full_name_hi FROM politicians")
politicians = {row[1]: (row[0], row[2], row[3]) for row in cursor.fetchall()}

alias_data = {
    "narendra-modi": [
        ("Narendra Modi", "EN", "NAME_VARIANT", True),
        ("नरेंद्र मोदी", "HI", "VERNACULAR", False),
        ("नरेंद्र दामोदरदास मोदी", "HI", "VERNACULAR", False),
        ("NaMo", "EN", "NICKNAME", False),
        ("ECI-2024-PC77-MODI", "EN", "OFFICIAL_IDENTIFIER", False, "ECI", "ECI-2024-PC77-MODI"),
        ("LS-MP-4530", "EN", "OFFICIAL_IDENTIFIER", False, "SANSAD", "LS-MP-4530"),
        ("1965", "EN", "OFFICIAL_IDENTIFIER", False, "MYNETA", "1965"),
    ],
    "amit-shah": [
        ("Amit Shah", "EN", "NAME_VARIANT", True),
        ("अमित शाह", "HI", "VERNACULAR", False),
        ("अमित अनिलचंद्र शाह", "HI", "VERNACULAR", False),
        ("ECI-2024-PC06-SHAH", "EN", "OFFICIAL_IDENTIFIER", False, "ECI", "ECI-2024-PC06-SHAH"),
        ("LS-MP-4912", "EN", "OFFICIAL_IDENTIFIER", False, "SANSAD", "LS-MP-4912"),
        ("1854", "EN", "OFFICIAL_IDENTIFIER", False, "MYNETA", "1854"),
    ],
    "rahul-gandhi": [
        ("Rahul Gandhi", "EN", "NAME_VARIANT", True),
        ("राहुल गांधी", "HI", "VERNACULAR", False),
        ("राहुल राजीव गांधी", "HI", "VERNACULAR", False),
        ("ECI-2024-PC52-GANDHI", "EN", "OFFICIAL_IDENTIFIER", False, "ECI", "ECI-2024-PC52-GANDHI"),
        ("LS-MP-4020", "EN", "OFFICIAL_IDENTIFIER", False, "SANSAD", "LS-MP-4020"),
        ("1721", "EN", "OFFICIAL_IDENTIFIER", False, "MYNETA", "1721"),
    ],
    "nitin-gadkari": [
        ("Nitin Gadkari", "EN", "NAME_VARIANT", True),
        ("नितिन गडकरी", "HI", "VERNACULAR", False),
        ("नितिन जयराम गडकरी", "HI", "VERNACULAR", False),
        ("ECI-2024-PC10-GADKARI", "EN", "OFFICIAL_IDENTIFIER", False, "ECI", "ECI-2024-PC10-GADKARI"),
        ("LS-MP-4682", "EN", "OFFICIAL_IDENTIFIER", False, "SANSAD", "LS-MP-4682"),
        ("1920", "EN", "OFFICIAL_IDENTIFIER", False, "MYNETA", "1920"),
    ],
    "piyush-goyal": [
        ("Piyush Goyal", "EN", "NAME_VARIANT", True),
        ("पीयूष गोयल", "HI", "VERNACULAR", False),
        ("पीयूष वेदप्रकाश गोयल", "HI", "VERNACULAR", False),
        ("ECI-2024-PC26-GOYAL", "EN", "OFFICIAL_IDENTIFIER", False, "ECI", "ECI-2024-PC26-GOYAL"),
        ("LS-MP-5102", "EN", "OFFICIAL_IDENTIFIER", False, "SANSAD", "LS-MP-5102"),
        ("6398", "EN", "OFFICIAL_IDENTIFIER", False, "MYNETA", "6398"),
    ],
    "eknath-shinde": [
        ("Eknath Shinde", "EN", "NAME_VARIANT", True),
        ("एकनाथ शिंदे", "MR", "VERNACULAR", False),
        ("एकनाथ संभाजी शिंदे", "MR", "VERNACULAR", False),
        ("MH-LA-147-SHINDE", "EN", "OFFICIAL_IDENTIFIER", False, "NEVA", "MH-LA-147-SHINDE"),
        ("8214", "EN", "OFFICIAL_IDENTIFIER", False, "MYNETA", "8214"),
    ],
    "devendra-fadnavis": [
        ("Devendra Fadnavis", "EN", "NAME_VARIANT", True),
        ("देवेंद्र फडणवीस", "MR", "VERNACULAR", False),
        ("देवेंद्र गंगाधरराव फडणवीस", "MR", "VERNACULAR", False),
        ("MH-LA-052-FADNAVIS", "EN", "OFFICIAL_IDENTIFIER", False, "NEVA", "MH-LA-052-FADNAVIS"),
        ("8102", "EN", "OFFICIAL_IDENTIFIER", False, "MYNETA", "8102"),
    ],
    "arvind-sawant": [
        ("Arvind Sawant", "EN", "NAME_VARIANT", True),
        ("अरविंद सावंत", "MR", "VERNACULAR", False),
        ("अरविंद गणपत सावंत", "MR", "VERNACULAR", False),
        ("ECI-2024-PC31-SAWANT", "EN", "OFFICIAL_IDENTIFIER", False, "ECI", "ECI-2024-PC31-SAWANT"),
        ("LS-MP-4650", "EN", "OFFICIAL_IDENTIFIER", False, "SANSAD", "LS-MP-4650"),
        ("6395", "EN", "OFFICIAL_IDENTIFIER", False, "MYNETA", "6395"),
    ],
    "varsha-gaikwad": [
        ("Varsha Gaikwad", "EN", "NAME_VARIANT", True),
        ("वर्षा गायकवाड", "MR", "VERNACULAR", False),
        ("वर्षा एकनाथ गायकवाड", "MR", "VERNACULAR", False),
        ("ECI-2024-PC29-GAIKWAD", "EN", "OFFICIAL_IDENTIFIER", False, "ECI", "ECI-2024-PC29-GAIKWAD"),
        ("LS-MP-5231", "EN", "OFFICIAL_IDENTIFIER", False, "SANSAD", "LS-MP-5231"),
        ("6410", "EN", "OFFICIAL_IDENTIFIER", False, "MYNETA", "6410"),
    ],
    "rahul-shewale": [
        ("Rahul Shewale", "EN", "NAME_VARIANT", True),
        ("राहुल शेवाळे", "MR", "VERNACULAR", False),
        ("राहुल रमेश शेवाळे", "MR", "VERNACULAR", False),
        ("ECI-2024-PC30-SHEWALE", "EN", "OFFICIAL_IDENTIFIER", False, "ECI", "ECI-2024-PC30-SHEWALE"),
        ("LS-MP-4710", "EN", "OFFICIAL_IDENTIFIER", False, "SANSAD", "LS-MP-4710"),
        ("6402", "EN", "OFFICIAL_IDENTIFIER", False, "MYNETA", "6402"),
    ],
    "sanjay-dina-patil": [
        ("Sanjay Patil", "EN", "NAME_VARIANT", False),
        ("संजय पाटील", "MR", "VERNACULAR", False),
        ("संजय दीना पाटील", "MR", "VERNACULAR", False),
        ("ECI-2024-PC28-PATIL", "EN", "OFFICIAL_IDENTIFIER", False, "ECI", "ECI-2024-PC28-PATIL"),
        ("LS-MP-4215", "EN", "OFFICIAL_IDENTIFIER", False, "SANSAD", "LS-MP-4215"),
        ("6418", "EN", "OFFICIAL_IDENTIFIER", False, "MYNETA", "6418"),
    ],
    "ravindra-waikar": [
        ("Ravindra Waikar", "EN", "NAME_VARIANT", True),
        ("रवींद्र वायकर", "MR", "VERNACULAR", False),
        ("रवींद्र दत्ताराम वायकर", "MR", "VERNACULAR", False),
        ("ECI-2024-PC27-WAIKAR", "EN", "OFFICIAL_IDENTIFIER", False, "ECI", "ECI-2024-PC27-WAIKAR"),
        ("LS-MP-5320", "EN", "OFFICIAL_IDENTIFIER", False, "SANSAD", "LS-MP-5320"),
        ("6425", "EN", "OFFICIAL_IDENTIFIER", False, "MYNETA", "6425"),
    ],
    "aaditya-thackeray": [
        ("Aaditya Thackeray", "EN", "NAME_VARIANT", True),
        ("आदित्य ठाकरे", "MR", "VERNACULAR", False),
        ("आदित्य उद्धव ठाकरे", "MR", "VERNACULAR", False),
        ("MH-LA-182-THACKERAY", "EN", "OFFICIAL_IDENTIFIER", False, "NEVA", "MH-LA-182-THACKERAY"),
        ("8530", "EN", "OFFICIAL_IDENTIFIER", False, "MYNETA", "8530"),
    ],
    "mangal-prabhat-lodha": [
        ("Mangal Lodha", "EN", "NAME_VARIANT", False),
        ("मंगल लोढ़ा", "HI", "VERNACULAR", False),
        ("मंगल प्रभात लोढ़ा", "HI", "VERNACULAR", False),
        ("MH-LA-185-LODHA", "EN", "OFFICIAL_IDENTIFIER", False, "NEVA", "MH-LA-185-LODHA"),
        ("8412", "EN", "OFFICIAL_IDENTIFIER", False, "MYNETA", "8412"),
    ],
    "zeeshan-siddique": [
        ("Zeeshan Siddique", "EN", "NAME_VARIANT", True),
        ("जीशान सिद्दीकी", "HI", "VERNACULAR", False),
        ("जीशान बाबा सिद्दीकी", "HI", "VERNACULAR", False),
        ("MH-LA-177-SIDDIQUE", "EN", "OFFICIAL_IDENTIFIER", False, "NEVA", "MH-LA-177-SIDDIQUE"),
        ("8620", "EN", "OFFICIAL_IDENTIFIER", False, "MYNETA", "8620"),
    ],
    "amin-patel": [
        ("Amin Patel", "EN", "NAME_VARIANT", True),
        ("अमीन पटेल", "HI", "VERNACULAR", False),
        ("अमीन अमीरअली पटेल", "HI", "VERNACULAR", False),
        ("MH-LA-186-PATEL", "EN", "OFFICIAL_IDENTIFIER", False, "NEVA", "MH-LA-186-PATEL"),
        ("8505", "EN", "OFFICIAL_IDENTIFIER", False, "MYNETA", "8505"),
    ],
}

total_inserted = 0
for slug, aliases in alias_data.items():
    if slug not in politicians:
        continue
    pol_id = politicians[slug][0]
    
    for item in aliases:
        name = item[0]
        lang = item[1]
        atype = item[2]
        is_prim = 1 if item[3] else 0
        authority = item[4] if len(item) > 4 else None
        ext_id = item[5] if len(item) > 5 else None
        
        cursor.execute("SELECT id FROM politician_aliases WHERE politician_id = ? AND alias_name = ?", (pol_id, name))
        if not cursor.fetchone():
            cursor.execute(
                "INSERT INTO politician_aliases (id, politician_id, alias_name, language_code, alias_type, source_authority, external_identifier, is_primary) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                (str(uuid.uuid4()), pol_id, name, lang, atype, authority, ext_id, is_prim)
            )
            total_inserted += 1

conn.commit()
cursor.execute("SELECT COUNT(*) FROM politician_aliases")
count = cursor.fetchone()[0]
print(f"Aliases seeded! Total in DB: {count} (New: {total_inserted})")
conn.close()
