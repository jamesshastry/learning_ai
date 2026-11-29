---
aliases: ["EIP-3009", "transfer-with-authorization"]
tags: [stablecoins, cryptography, usdc, payment-authorization]
type: concept
first_seen: agentic-ai-summit-2026/76
sources:
  - course: agentic-ai-summit-2026
    lecture: "76"
    timestamps: ["35:44"]
---
# EIP-3009 Authorization

A signed off-chain authorization in which the agent commits to paying a specified amount of USDC to a specified address; it is attached as a header on the retried HTTP request and serves as the seller's proof that payment is authorized.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 76**

## Related Concepts

- [[Nanopayments]] (component of) — nanopayments net many such authorizations instead of settling each one
