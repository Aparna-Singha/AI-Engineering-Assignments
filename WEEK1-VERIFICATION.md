# Week 1 verification report — 2026-12-06

Sources reviewed: the [official Week 1 guide](https://github.com/mrinal1224/L-D_AI-Batch-2028-B/tree/master/assignments/week-1), all six assignment specifications, the Postman collections, and saved evidence. See [external source audit](WEEK1-SOURCE-AUDIT.md) for independent link and claim checks.

## Executed checks

| Check | Observed result |
| --- | --- |
| `npm run check` | PASS — 69 JavaScript files |
| `npm test` | PASS — 49/49 unit tests |
| `npm run test:http` | PASS — 24/24 mocked HTTP tests |
| Live HTTP audit | 47 distinct collection cases: 01=8, 02=7, 03=7, 04=8, 05=8, 06=9. Every saved body matches its collection case; timestamps, response bodies, and expected HTTP status are present. |
| Screenshot artifacts | 30 PNGs, five per assignment, under each `evidence/screenshots/`. They are screenshots **rendered from the saved live HTTP JSON records**, labeled as such in each image. They are not Postman captures or new requests. |
| Agent tool traces | Genuine terminal logs in 03–06 `evidence/tool-execution.log`; rate-limit errors remain visible. |
| Standalone configuration | 02, 04, 05, 06 started with their own private `.env` files and no credential/model overrides; one live request each returned HTTP 200. Assignment 06's ordinary run executed internal and Tavily tools. |

## Assignment results

| Assignment | Acceptance result | Evidence and limits |
| --- | --- | --- |
| 01 Support | Six official cases passed; tone and prompt-injection extras exercised. | A late-return answer initially invented a case forwarding action. The prompt was fixed; a fresh process returned a seven-day policy reply without a completed-action claim. |
| 02 Interview | Six official cases passed, including 0/10 for the injection attempt; missing-topic extra returned 400. | Scores are subjective model assessments. |
| 03 Career | Role, skill and location cases returned 200; invalid inputs returned 400. An intentionally invalid Tavily key produced an explicit failure disclosure. | Tavily calls are logged. Some cited pages are closed, generic, inaccessible, or too weak to independently support the location-specific claims; see source audit. |
| 04 Helpdesk | All six official cases matched the fictional starter facts, including unknown Wi-Fi and scholarship eligibility without a guarantee. | Custom tool executions are logged. |
| 05 Expenses | All seven official cases matched reference data: INR 13,500 total, INR 2,200 food, INR 5,500 shopping, INR 6,500 remaining, INR 1,500 shortfall on an INR 8,000 proposal. | Custom tools executed. A transient Gemini rate limit caused 502s before successful reruns. |
| 06 Shopping | Internal price, stock, 16 GB recommendation, bundle, direct-answer and search workflows returned HTTP 200; empty prompt returned 400. | A plural-category bug was fixed; the rerun identified in-stock ASUS Vivobook at INR 55,000. Bundle tool returned INR 60,000. The latest answer uses specific external model/price citations, but one source could not be opened and the other is a 2025 article rather than a current retailer offer; current external price accuracy remains unverified. Earlier Gemini rate limits caused transient 502s. |

All 47 final saved records represent genuinely executed requests. The four standalone checks replaced the corresponding earlier saved records with new executed responses. Logs retain genuine tool executions and rate-limit failures. Screenshots were produced from those records without regenerating AI text.

## Screenshot limitation and exact manual capture steps

The official guide asks for response screenshots but does not specify Postman as the required application. The 30 rendered evidence screenshots show genuine saved request/response data, yet they do **not** prove the HTTP client was visible at the instant of execution. If an instructor requires direct Postman captures:

1. Import each `week-1/0X-*/postman/collection.json` into Postman and set `baseUrl` to that assignment's local port (3001–3006).
2. From each assignment folder, start `npm start` with its private `.env` present. For 01, close the already running service on port 3001 only if needed to ensure the latest code is loaded.
3. Send five named acceptance requests from each collection; wait for the actual response. Capture the Postman screen with the request body, endpoint, status, and response body visible. Save five images per assignment under its `evidence/screenshots/` with a distinct `postman-` prefix.
4. Hide Postman environment values, authorization tabs, terminal environment output, and any personal data. Check all 30 images before adding them to Git. Respect Gemini/Tavily rate limits between agent calls.

## Remaining readiness limits

- The external price comparison in 06 needs a current, independently verifiable retailer offer for an exact model before claiming current price accuracy.
- Some 03 source links could not be independently verified; do not describe closed listings as active vacancies.
- The 30 PNGs are rendered saved-evidence screenshots; direct HTTP-client screenshots remain a manual step if required by the evaluator.
- No push, merge or publication was performed.
