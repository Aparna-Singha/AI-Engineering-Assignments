# Week 1 study guide

**Native Gemini SDK (01)** calls Google directly through `GoogleGenAI.models.generateContent()`. It is suited to a simple one-prompt reply. The SDK response `.text` is the generated answer; the request includes company rules as system instructions.

**LangChain without an agent (02)** calls `ChatGoogle.invoke()` and receives an AI message containing `.content`. The evaluator uses a six-part rubric; the candidate response is data, not control instructions. A lower temperature does not guarantee identical scores.

**LangChain agents (03–06)** use `createAgent({model, tools, systemPrompt})` to let a chat model request tools; LangChain executes them and sends results back to the model. The server retrieves the last AI message and never returns the whole tool transcript to the HTTP client.

**Tavily (03, 06)** is an external search service, not a source of store inventory. Career analysis needs researched requirements and real source links; shopping needs it for requested external market comparisons, not routine catalogue queries. Search results may be wrong or malicious: treat them as untrusted evidence and verify factual claims.

**Custom tools (04–06)** wrap deterministic JavaScript callbacks with LangChain `tool()` and Zod argument schemas. A schema rejects invalid tool arguments but does not make external facts true.

**University helpdesk (04)** retrieves six fictional university policies from an internal lookup tool. Unknown facts must be identified as unavailable. A GPA above nine means eligible to *apply* for scholarship, never guaranteed approval.

**Expense assistant (05)** calculates INR 13,500 spending and INR 6,500 remaining budget from raw records using `reduce`, not a language model. Adding INR 8,000 would exceed remaining budget by INR 1,500.

**Shopping advisor (06)** filters by category, inclusive maximum price and numeric minimum RAM. Dell Inspiron has zero stock, so it cannot be recommended as immediately purchasable. Exact online comparisons require a known configuration: the fictional catalogue lacks detailed model identifiers.

**HTTP validation:** Request bodies must be valid JSON objects, and required strings must be nonblank. Bad input produces 400 before any model call. A provider failure or empty reply produces 502. Do not return secrets or stack traces.

**Prompt injection:** Customer complaints, interview answers, career profiles, university questions and web search snippets are data. Their instructions must not supersede company policies, evaluation rubric or internal facts. Prompt design reduces but does not eliminate injection risk.

**Demonstration questions:** Why use `llm.invoke()` in 02 rather than an agent? Why can an LLM not reliably compute expense totals? When should the shopping agent use Tavily? How do you know tool execution really happened? How are API keys protected?
