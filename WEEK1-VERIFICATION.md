# Week 1 verification report — 2026-12-04

## Verified in the development container (offline)

- `npm run check`: **PASS** — 69 JavaScript files syntax checked.
- `npm test`: **PASS** — 49/49 pure unit tests across six assignments. See local `verification-unit-tests.txt` generated on handoff.
- Starter data and fixed numerical expectations: **PASS**, covered by pure unit tests.
- No real API keys configured in development: **BLOCKED** for provider-backed calls.

## Verified after publication

- GitHub push to [Aparna-Singha/AI-Engineering-Assignments](https://github.com/Aparna-Singha/AI-Engineering-Assignments): **PASS**.
- [GitHub Actions run #1](https://github.com/Aparna-Singha/AI-Engineering-Assignments/actions/runs/47395126105): **SUCCESS** on commit `11bfeee4`. It installed dependencies, checked JavaScript syntax, ran unit tests, and ran mock-backed HTTP contract tests.
- CI checks do **not** establish live Gemini/Tavily behavior.

## Not yet verified

| Category | Status | Evidence required |
|---|---|---|
| `npm install` | BLOCKED | npm registry unavailable in development container |
| `npm run test:http` | BLOCKED | Install dependencies, execute Express HTTP integration tests |
| Gemini SDK execution (01) | NOT RUN | Real HTTP response from Gemini |
| LangChain `llm.invoke` (02) | NOT RUN | Real score and feedback |
| Career Tavily research (03) | NOT RUN | Actual Tavily tool result and live source URLs |
| University custom tool execution (04) | NOT RUN | Real agent tool trace and output |
| Expense multi-tool execution (05) | NOT RUN | Real agent tool trace and expected totals |
| Shopping internal + Tavily execution (06) | NOT RUN | Internal and external tool traces with sourced links |
| Thirty genuine response screenshots | NOT RUN | Screenshots from actual executed HTTP/Postman requests |
| GitHub upload | NOT RUN | Student-owned repository and pushed commit |

## Requirement-by-requirement audit

| Assignment | Implementation | Pure unit tests | API integration | Live provider and tools | Screenshots |
|---|---|---|---|---|---|
| 01 Support | Implemented | PASS | PASS (CI; mocked) | NOT RUN | NOT RUN |
| 02 Interview | Implemented | PASS | PASS (CI; mocked) | NOT RUN | NOT RUN |
| 03 Career | Implemented | PASS | PASS (CI; mocked) | NOT RUN | NOT RUN |
| 04 Helpdesk | Implemented | PASS | PASS (CI; mocked) | NOT RUN | NOT RUN |
| 05 Expenses | Implemented | PASS | PASS (CI; mocked) | NOT RUN | NOT RUN |
| 06 Shopping | Implemented | PASS | PASS (CI; mocked) | NOT RUN | NOT RUN |

## Rubric note

No mark estimate is presented as an instructor grade. Live output accuracy and relevance (20%) and real agent behavior (25%) cannot be honestly graded without configured providers and observed execution. The official submission needs actual screenshots/logs. Bonus features were added to assignments 02, 03 and 06; `add_expense` mutation in 05 was deliberately omitted as optional.
