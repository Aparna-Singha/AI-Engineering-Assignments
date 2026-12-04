# Development and evidence collection after GitHub publication

**Repository:** https://github.com/Aparna-Singha/AI-Engineering-Assignments

**Published:** 2026-12-04 on `main` (initial commit `11bfeee4aa1120e8fe1ed59b65be5e0bf7a8aacf`).

**CI:** [Successful GitHub Actions run](https://github.com/Aparna-Singha/AI-Engineering-Assignments/actions/runs/47395126105) installed npm dependencies, passed JS syntax checks, passed unit tests, and passed mock-backed HTTP tests. This does **not** verify live model/search behavior.

## Clone and run

```bash
git clone https://github.com/Aparna-Singha/AI-Engineering-Assignments.git
cd AI-Engineering-Assignments
npm install
npm run check
npm test
npm run test:http
```

Create an untracked `.env` from the provided `.env.example` for each assignment. Set `GOOGLE_API_KEY`, `GEMINI_MODEL`, and for assignment 03 and external-shopping comparisons in 06, `TAVILY_API_KEY`. Never share or commit these keys.

Run each server separately, for example `npm run start --workspace=week1-01-customer-support`. Import Postman collections from each `week-1/0*/postman/collection.json` and send live requests to ports 3001–3006.

## Still required before submission

1. Live Gemini outputs for all six projects and real Tavily search runs for assignments 03 and 06.
2. At least five genuine request/response screenshots per assignment (30 minimum).
3. Actual terminal tool-call traces for agent assignments 03, 04, 05 and 06.
4. Review secrets and personal data in all evidence; review/commit a dependency lockfile if appropriate.
5. Update `WEEK1-VERIFICATION.md` and `SUBMISSION-CHECKLIST.md` from real evidence and then push the evidence commit.
6. Independently review and understand generated code and comply with course AI-use requirements.

Do not describe mock tests as live integration evidence.
