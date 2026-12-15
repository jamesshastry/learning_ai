---
aliases: ["dynamic batching", "iteration-level batching"]
tags: [inference, scheduling, infrastructure]
type: concept
first_seen: cmu-agents-f26/12
sources:
  - course: cmu-agents-f26
    lecture: "12"
    timestamps: ["13:48", "15:09"]
  - course: cs336
    lecture: "10"
    timestamps: ["55:00"]
---
# Continuous Batching

An inference serving technique that dynamically adds and removes requests from the batch as they arrive and complete, rather than waiting for all requests in a static batch to finish. Dramatically improves GPU utilization for serving.

## Key Points from Sources

- **cmu-agents-f26 Lecture 12**
- **cs336 Lecture 10**

## Related Concepts

- [[Inference-Trainer Split]] (part of) — It is a core optimization inside the inference engine.
- [[PagedAttention]] (related to) — Often implemented together in inference servers like vLLM
