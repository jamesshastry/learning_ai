---
aliases: ["shared expert", "always-on experts"]
tags: [moe, architecture]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["40:35", "42:20"]
  - course: cs336
    lecture: "04"
    timestamps: ["54:34", "55:38"]
---
# Shared Experts

Experts in an MoE layer that are activated for every token, whatever the router selects. They capture computation every token needs, so routed experts do not each relearn the same foundation and can specialize. Some frontier open models use one, but not all do.

## Key Points from Sources

- **cme295 Lecture 02**
- **cs336 Lecture 04**

## Related Concepts

- [[Mixture of Experts]] (part of) — a 2026-era refinement alongside fine-grained experts
