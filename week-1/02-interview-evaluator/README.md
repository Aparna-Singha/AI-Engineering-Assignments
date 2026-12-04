# AI Interview Feedback System

Source: [Official Week 1 02](https://github.com/mrinal1224/L-D_AI-Batch-2028-B/blob/master/assignments/week-1/02-interview-evaluator.md)

## Purpose

Returns score/verdict/strengths/gaps/improved answer/follow-up. Optional referenceAnswer supported; scores are subjective.

## Stack

LangChain invoke; JavaScript, Express, dotenv, and the course-specified SDKs. Node.js 20+ recommended; Node.js 22 tested for dependency-free unit tests.

## Setup

From the repository root:

```bash
npm install
cp week-1/02-interview-evaluator/.env.example week-1/02-interview-evaluator/.env
# Edit .env locally (do not commit API keys)
npm run start --workspace=week1-02-interview-evaluator
```

Set GOOGLE_API_KEY and choose a valid `GEMINI_MODEL` identifier. If running from inside the assignment directory, use `npm start` after dependencies are installed.

## HTTP contract

**POST** `/interview/evaluate` on `http://localhost:3002`. Successful responses are `{"response":"non-empty final AI text"}` (HTTP 200). Invalid requests return HTTP 400, and failed upstream AI calls or empty generated answers return HTTP 502.

Example:

```bash
curl -i -X POST http://localhost:3002/interview/evaluate \
  -H 'Content-Type: application/json' \
  -d '{"topic": "JavaScript", "difficulty": "beginner", "question": "What is a closure in JavaScript?", "candidateAnswer": "A function that remembers variables in its lexical environment."}'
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
