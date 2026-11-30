---
aliases: ["paired t-test", "matched comparison", "paired significance test"]
tags: [statistics, evaluation, methodology, stochasticity]
type: concept
first_seen: cs294-agentic-f25/07
sources:
  - course: cs294-agentic-f25
    lecture: "07"
    timestamps: ["20:00"]
  - course: cs312
    lecture: "03"
    timestamps: ["51:35", "52:11", "53:07", "53:43", "54:09"]
---
# Paired Comparison Testing

Comparing two methods on the same test examples and testing the per-example differences, instead of checking whether independent error bars overlap. Naive standard errors mix run-to-run noise with variation in problem difficulty, which both methods share. Pairing removes the latter and can show significance where the error bars overlap, which matters for evals like SWE-bench.

## Key Points from Sources

- **cs294-agentic-f25 Lecture 07**
- **cs312 Lecture 03**

## Related Concepts

- [[Predictable Noise]] (reduces) — Paired testing reduces noise compared to independent evaluation
- [[Training Randomness Sources]] (uses) — Run-to-run noise is the part that remains after pairing
- [[Statistical Significance]] (related to) — A more powerful route to a significance claim
