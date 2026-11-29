---
aliases: ["nanopayment rail", "gas-free micropayments"]
tags: [micropayments, stablecoins, settlement, blockchain-scaling]
type: concept
first_seen: agentic-ai-summit-2026/76
sources:
  - course: agentic-ai-summit-2026
    lecture: "76"
    timestamps: ["39:46", "40:34"]
---
# Nanopayments

Circle layer for sub-cent, high-frequency payments where buyers deposit into a gateway smart contract, sellers get a 50-100 ms reserve/deduct answer from Circle instead of an on-chain settlement, and thousands of authorizations are netted in a trusted execution environment and broadcast as one transaction.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 76**

## Related Concepts

- [[x402 Protocol]] (extends) — keeps the same signed-authorization flow but avoids per-call gas cost
- [[EIP-3009 Authorization]] (enabled by) — nets many signed authorizations rather than settling each on chain
