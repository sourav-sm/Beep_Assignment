# NOTES

1. Fixed case-sensitive city normalization so aliases like Bangalore correctly map to Bengaluru.
2. Fixed experience parsing to use the lowest number in ranges such as `0-2 yrs` and `1-3 years`.
3. Fixed duplicate detection to ignore case differences and URL tracking parameters such as `utm_source`.
4. Preserved the existing test cases and function names without modifying tests.
5. Added `search(jobs, city=None, role_contains=None, fresher_only=True)` to support city, role, and fresher filtering.
6. Built a FastAPI `GET /jobs` endpoint with query parameters and JSON responses.
7. Added newest-first sorting using the dataset's `posted_on` field.
8. Built a mobile-first React + Vite frontend with city filtering and job-title search.
9. Used the existing `jobs.json` dataset and connected the frontend to the backend API.
10. Discarded unnecessary complexity and kept the implementation lightweight.