# AI development documentation

## AI feature
The AI assistant accepts a user question and returns concise business guidance. When an OpenAI key is configured, the server sends a constrained system prompt and question to the selected model. Without a key, the application returns a deterministic demo answer and marks it as demo output.

## Example prompts used during development
1. “What should I focus on this month?” — checks whether the assistant can offer practical priorities without inventing unsupported metrics.
2. “Explain the revenue trend and suggest next steps.” — checks revenue context and cautious recommendations.
3. “How can I improve customer retention?” — checks that the assistant distinguishes available customer count from unavailable cohort/retention data.
4. “What is our organic traffic share?” — checks use of the 42% sample channel metric.

## AI-assisted workflow
- Used an AI coding assistant to plan route structure, reusable components and typed demo data.
- Generated an initial component and API implementation, then reviewed imports, data boundaries, route behavior and error paths.
- Added server-side key handling, session checks, question validation and an explicit demo fallback.
- Reviewed all generated code for consistency and documented limitations rather than presenting sample metrics as real results.

## Verification checklist
- [ ] Confirm the AI API responds with a configured key.
- [ ] Confirm demo response is labelled when no key is present.
- [ ] Confirm an unauthenticated request receives HTTP 401.
- [ ] Confirm empty and oversized prompts are rejected.
- [ ] Confirm provider failures return a safe error without exposing the API key.

## Limitations
AI output can be incorrect or incomplete. It only receives a small fixed set of sample metrics, not the full transaction table or a live database. Human verification is required for business decisions.
