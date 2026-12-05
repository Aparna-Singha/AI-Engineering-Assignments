# AI Engineering Assignments — Week 1

Six independent Node.js / Express backend AI applications following the [official SST Batch 2028-B Week 1 assignment guide](https://github.com/mrinal1224/L-D_AI-Batch-2028-B/tree/master/assignments/week-1).

**Status (2026-12-06):** The local verification recorded 47 live requests, 30 clearly labeled screenshots rendered from those saved responses, and agent tool logs. Syntax, unit, and mocked HTTP tests pass. External price claims in Assignment 06 need further grounding; direct Postman screenshots may be needed if the evaluator requires them. These latest changes have not been pushed.

## Applications

| Folder | Assignment | HTTP route | Default port |
|---|---|---|---|
| [01-customer-support](week-1/01-customer-support/README.md) | AI Customer Support Assistant | `/support/reply` | 3001 |
| [02-interview-evaluator](week-1/02-interview-evaluator/README.md) | AI Interview Feedback System | `/interview/evaluate` | 3002 |
| [03-career-research](week-1/03-career-research/README.md) | AI Career Research Assistant | `/career/analyze` | 3003 |
| [04-university-helpdesk](week-1/04-university-helpdesk/README.md) | AI University Helpdesk Agent | `/helpdesk/chat` | 3004 |
| [05-expense-assistant](week-1/05-expense-assistant/README.md) | AI Smart Expense Assistant | `/expenses/chat` | 3005 |
| [06-shopping-advisor](week-1/06-shopping-advisor/README.md) | AI Shopping Advisor and Market Comparison Agent | `/shopping/chat` | 3006 |

## Requirements

- Node.js 20+ (Node.js 22 recommended)
- npm
- Gemini API key; configure `GOOGLE_API_KEY` and a valid `GEMINI_MODEL` in each assignment's `.env`
- Tavily API key for 03 and external comparison queries in 06 (`TAVILY_API_KEY`)

API keys are never stored in tracked files. Copy `.env.example` into `.env` for each service you want to run.

## Install and run

```bash
npm install
npm run check
npm test
npm run test:http

# Example: run customer support (port 3001)
cp week-1/01-customer-support/.env.example week-1/01-customer-support/.env
# Edit .env
npm run start --workspace=week1-01-customer-support
```

Every folder also includes a local `package.json`. To run an individual service, enter its folder, run `npm install` and then `npm start`.

Each service has its own importable Postman collection under `postman/collection.json`. It contains the official acceptance scenarios, not fabricated responses.

## Quality and completion

Run pure unit tests without API credentials: `npm test`. Run HTTP contract tests with injected fake responders after installing npm packages: `npm run test:http`. The HTTP tests intentionally do not spend provider credits and do not establish real agent behavior.

See [Week 1 verification](WEEK1-VERIFICATION.md), [source audit](WEEK1-SOURCE-AUDIT.md), [submission checklist](SUBMISSION-CHECKLIST.md) and [study guide](STUDY-GUIDE.md).

## Security

- `.env` and `node_modules` ignored by Git
- No live credentials or personal data in saved evidence; screenshots are labeled renderings of genuine saved responses
- User-provided text and external search results are treated as untrusted
- HTTP 502 used for upstream failures rather than returning raw stack traces
- External market evidence must come from actual search-tool execution

## Notes

Review the remaining source-accuracy and screenshot-provenance limits in the verification report before submission. Read and understand the code before evaluation; do not misrepresent the use of AI assistance.
