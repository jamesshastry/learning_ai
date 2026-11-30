---
aliases: ["Meta-Verifier", "Meta Verification"]
tags: [verification, reasoning, rewards]
type: concept
first_seen: cs329a/20
sources:
  - course: cs329a
    lecture: "20"
    timestamps: ["17:06", "18:03", "19:09", "21:55"]
---
# Meta-Verification

An additional block that reviews the verifier's own analysis of a reasoning chain. It checks whether the issues the verifier identified actually exist and whether the score follows from them, which reduces fabricated errors. Experts annotate the evaluation quality and, once seeded, labeling can be automated.

## Key Points from Sources

- **cs329a Lecture 20**

## Related Concepts

- [[Self-Verification]] (component of) — The meta-verifier is the extra layer in DeepSeekMath-V2's loop
- [[LLM-as-Judge]] (uses) — The verifier is an LLM judge whose analysis is being audited
