---
aliases: ["KV cache offloading", "hierarchical KV cache", "hybrid KV cache", "HiCache"]
tags: [kv-cache, agents, long-context, memory-hierarchy, prefix-caching, cost-optimization]
type: concept
first_seen: agentic-ai-summit-2026/85
sources:
  - course: agentic-ai-summit-2026
    lecture: "85"
    timestamps: ["10:55", "12:00"]
  - course: agentic-ai-summit-2026
    lecture: "86"
    timestamps: ["04:08"]
---
# KV Connector

SGLang's tiered KV cache design that moves cache from HBM down to DRAM and onward to external storage, paired with a hybrid KV cache that keeps prefix caching working on newer hybrid model architectures. Together they raise cache hit rate and cut serving cost for repetitive agentic prefixes.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 85**
- **agentic-ai-summit-2026 Lecture 86**

## Related Concepts

- [[Prefill-Decode Disaggregation]] (enables) — the same abstraction carries KV movement between prefill and decode instances
- [[vLLM]] (component of) — core mechanism for multi-turn agent session performance
- [[SGLang]] (component of) — shipped as part of the SGLang runtime
