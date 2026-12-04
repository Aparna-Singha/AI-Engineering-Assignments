# AI Smart Expense Assistant

Source: [Official Week 1 05](https://github.com/mrinal1224/L-D_AI-Batch-2028-B/blob/master/assignments/week-1/05-expense-assistant.md)

## Purpose

Four custom tools and deterministic JS arithmetic; budget INR 20,000, spending INR 13,500, remainder INR 6,500.

## Stack

LangChain + four custom tools; JavaScript, Express, dotenv, and the course-specified SDKs. Node.js 20+ recommended; Node.js 22 tested for dependency-free unit tests.

## Setup

From the repository root:

```bash
npm install
cp week-1/05-expense-assistant/.env.example week-1/05-expense-assistant/.env
# Edit .env locally (do not commit API keys)
npm run start --workspace=week1-05-expense-assistant
```

Set GOOGLE_API_KEY and choose a valid `GEMINI_MODEL` identifier. If running from inside the assignment directory, use `npm start` after dependencies are installed.

## HTTP contract

**POST** `/expenses/chat` on `http://localhost:3005`. Successful responses are `{"response":"non-empty final AI text"}` (HTTP 200). Invalid requests return HTTP 400, and failed upstream AI calls or empty generated answers return HTTP 502.

Example:

```bash
curl -i -X POST http://localhost:3005/expenses/chat \
  -H 'Content-Type: application/json' \
  -d '{"prompt": "Where am I spending the most and how much budget is left?"}'
```

The generated response is not deterministic; the examples in the official assignment are illustrative.

## Tests

From the root:

```bash
npm test                       # pure unit tests, no credentials needed
npm run test:http              # HTTP contract tests with injected fake responders (requires npm install)
npm run check                  # JavaScript syntax checks
```

Import `postman/collection.json` into Postman. Set `baseUrl` and run the requests with real credentials for a provider-backed demonstration. Postman collections are **test definitions**, not proof of execution.

## Implementation notes

- Input validation runs before model or agent invocation.
- Company/university/catalogue/expense starter data are fictional where specified.
- For agent tasks, only final AI message text is returned, not tool histories.
- Secret values are loaded from `.env` and never printed.
- Live provider behavior and actual screenshots must still be verified with real credentials.

## Acceptance evidence

See `../../WEEK1-VERIFICATION.md` and `evidence/README.md`. The repository does not claim that live tests or screenshots were run unless real evidence is present.
