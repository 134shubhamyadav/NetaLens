# NetaLens (नेता लेंस) — Security, Privacy & Reliability Audit

**Document Version:** 1.0.0  
**Audit Date:** November 14, 2026  
**Status:** Baseline Documentation (Inspection Only)  

---

## 1. Authentication and Authorization Posture

### A. Current Status: Public Access Engine
- **User Authentication:** **None.** NetaLens does not maintain user accounts, passwords, JWT tokens, OAuth providers, or citizen login sessions.
- **Access Control:** All data endpoints (`/api/v1/politicians`, `/api/v1/compare`, `/api/v1/activities/recent`) are completely public and accessible without credentials.
- **Architectural Rationale:** Conceived as a constitutional public utility under Article 19(1)(a) where voter access should be frictionless and anonymous.

### B. Identified Vulnerability: Unauthenticated Administrative Triggers
- **Endpoint:** `POST /api/v1/ingestion/trigger`
- **Current Behavior:** Any client on the network can trigger a background ingestion pipeline run.
- **Risk:** Potential Denial-of-Service (DoS) or resource exhaustion if automated crawlers or malicious actors repeatedly spam the trigger endpoint.
- **Remediation Recommendation:** Secure this endpoint behind an administrative API key (e.g., `X-Admin-Key` header) or restrict access to localhost/internal subnet.

---

## 2. Voter Privacy & Data Protection (DPDP Act Compliance)

NetaLens adheres to the **"Zero Voter Telemetry"** principle:
- **No Analytics / Tracking Pixels:** No Google Analytics, Meta Pixel, or third-party user behavior trackers are loaded in `layout.tsx` or `page.tsx`.
- **No Voter Data Storage:** The database has zero tables for storing citizen IP addresses, search queries, voter IDs, device fingerprints, or location history.
- **Camera Stream Privacy:** In the camera/scanner modal, video frame captures are processed in-memory. No uploaded poster imagery is saved to permanent server disk or cloud buckets.
- **Regulatory Alignment:** Fully compliant with the Indian **Digital Personal Data Protection Act (DPDP), 2023** by virtue of absolute zero collection of personal user data.

---

## 3. Database Security & Injection Protections

1. **SQL Injection:**
   - **Protection:** All database interactions utilize **SQLAlchemy 2.0 ORM** with parameterized queries (`select()`, `where()`, `offset()`, `limit()`).
   - **Empirical Check:** In `scratch/inspect_db.py`, `scripts/run_ingestion_pipeline.py`, and endpoint queries, zero raw string concatenation is used for table queries.
2. **SQLite File Security:**
   - The database file is located at `backend/netalens.db`.
   - File system permissions should restrict write access to the running backend user process.
3. **Concurrency & Thread Safety:**
   - `aiosqlite` is configured with `check_same_thread=False` and session lifespan managed via async generator `get_db()`.
   - Rollback is automatically invoked in `try...except` blocks if a database transaction fails.

---

## 4. Input Validation & Network Surface

1. **Pydantic V2 Request Validation:**
   - Query parameters are bounded: `skip: int = Query(0, ge=0)`, `limit: int = Query(20, ge=1, le=100)`.
   - Protects against memory exhaustion from oversized pagination requests.
2. **Entity Resolution String Sanitization:**
   - In `backend/app/services/identity_resolution.py`, incoming name queries are sanitized via `re.compile()` stripping punctuation and limiting token length, preventing regex catastrophic backtracking (ReDoS).
3. **File Upload Handling (`POST /api/v1/scan/poster`):**
   - **Current State:** Accepts `file: Optional[UploadFile] = File(None)`.
   - **Observation:** Currently, the endpoint only inspects `file.filename` to extract text hints; it does not read the binary stream or execute file handlers.
   - **Risk:** A client could upload an oversized multi-gigabyte file causing memory pressure.
   - **Remediation Recommendation:** Add maximum upload file size constraint (e.g. 5 MB) and MIME-type validation (`image/jpeg`, `image/png`, `image/webp`).

---

## 5. CORS & Network Boundaries

In `backend/app/core/config.py`:
```python
BACKEND_CORS_ORIGINS: List[str] = [
    "http://localhost:3028",
    "http://127.0.0.1:3028",
    "http://localhost:3000",
]
```
- CORS is restricted to local development origins.
- Cross-origin credentials (`allow_credentials=True`) are enabled.
- For production deployment, wildcard origins must never be allowed, and production domain names should be loaded from `.env`.

---

## 6. Dependency Health & Reliability Summary

- **Python Dependencies:** All 14 dependencies in `backend/requirements.txt` are explicitly pinned with versions (`fastapi==0.162.6`, `sqlalchemy==2.0.38`, `pydantic==2.14.3`).
- **Node.js Dependencies:** Managed via `package-lock.json` with exact semantic versions (`next: ^16.4.6`, `react: ^19.3.1`).
- **Process Isolation:** Frontend runs on **Port 3028** and backend runs on **Port 8000**, with **Port 3000 strictly untouched**.
