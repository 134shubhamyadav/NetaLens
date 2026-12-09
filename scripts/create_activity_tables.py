import sqlite3

conn = sqlite3.connect('backend/netalens.db')
cursor = conn.cursor()

cursor.executescript('''
CREATE TABLE IF NOT EXISTS politician_aliases (
    id VARCHAR(36) PRIMARY KEY,
    politician_id VARCHAR(36) NOT NULL REFERENCES politicians(id) ON DELETE CASCADE,
    alias_name VARCHAR(255) NOT NULL,
    language_code VARCHAR(10) NOT NULL DEFAULT 'EN',
    alias_type VARCHAR(50) NOT NULL DEFAULT 'NAME_VARIANT',
    source_authority VARCHAR(100),
    external_identifier VARCHAR(100),
    is_primary BOOLEAN NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_alias_lookup ON politician_aliases(alias_name, language_code);
CREATE INDEX IF NOT EXISTS idx_alias_politician ON politician_aliases(politician_id);

CREATE TABLE IF NOT EXISTS political_activities (
    id VARCHAR(36) PRIMARY KEY,
    politician_id VARCHAR(36) NOT NULL REFERENCES politicians(id) ON DELETE CASCADE,
    activity_type VARCHAR(50) NOT NULL,
    title VARCHAR(500) NOT NULL,
    summary TEXT NOT NULL,
    category VARCHAR(50) NOT NULL DEFAULT 'CIVIC',
    source_id VARCHAR(36) REFERENCES sources(id),
    source_url TEXT NOT NULL,
    source_publisher VARCHAR(255) NOT NULL,
    published_at TIMESTAMP NOT NULL,
    discovered_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    last_verified_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    verification_status VARCHAR(50) NOT NULL DEFAULT 'VERIFIED',
    is_official_record BOOLEAN NOT NULL DEFAULT 1,
    external_reference_id VARCHAR(255) UNIQUE,
    metadata_json TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_activity_timeline ON political_activities(politician_id, published_at);
CREATE INDEX IF NOT EXISTS idx_activity_type_time ON political_activities(activity_type, published_at);

CREATE TABLE IF NOT EXISTS ingestion_jobs (
    id VARCHAR(36) PRIMARY KEY,
    worker_name VARCHAR(100) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'RUNNING',
    started_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP,
    records_ingested INTEGER NOT NULL DEFAULT 0,
    records_updated INTEGER NOT NULL DEFAULT 0,
    errors_count INTEGER NOT NULL DEFAULT 0,
    last_successful_sync TIMESTAMP,
    error_summary TEXT,
    execution_context TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_ingestion_worker ON ingestion_jobs(worker_name, started_at);
''')

conn.commit()
cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name IN ('politician_aliases', 'political_activities', 'ingestion_jobs')")
tables = cursor.fetchall()
print('Verified tables in DB:', tables)
conn.close()
