---
aliases: ["x402", "HTTP 402 payments", "Payment Required flow"]
tags: [agentic-commerce, http, micropayments, protocols]
type: concept
first_seen: agentic-ai-summit-2026/76
sources:
  - course: agentic-ai-summit-2026
    lecture: "76"
    timestamps: ["33:53", "39:01"]
---
# x402 Protocol

Payment scheme that activates the long-dormant HTTP 402 "Payment Required" status code: a seller answers an agent's request with an amount and a chain address, the agent signs an authorization and re-requests the same endpoint with a payment header, and the seller then releases the resource.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 76**

## Related Concepts

- [[EIP-3009 Authorization]] (component of) — the signed authorization is what the agent attaches to the retried request
- [[Agent Wallet]] (enabled by) — the agent must hold signing keys and funds to answer a 402
