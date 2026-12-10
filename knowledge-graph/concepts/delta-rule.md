---
aliases: []
tags: [memory, linear-attention]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: ["58:21", "01:03:03", "01:12:55"]
---
# Delta Rule

A write rule for a matrix memory, $S\leftarrow S-\beta(Sk-v)k^\top$, equivalent to multiplying the old state by $(I-\beta kk^\top)$ before writing $kv^\top$. The factor acts like a projection that removes whatever was stored along the new key, so a new value replaces an old one instead of adding to it. This cuts interference compared with plain outer-product writes. Its ideal version is the least-squares (best linear) memory.

## Key Points from Sources

- **cs312 Lecture 12**

## Related Concepts

- [[Gated DeltaNet]] (part of) — Core erase-and-write step
- [[Associative Memory Capacity]] (related to) — One of the compared write rules
