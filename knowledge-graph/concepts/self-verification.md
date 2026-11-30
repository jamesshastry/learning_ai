---
aliases: ["Self-Verifying Proof Generation"]
tags: [verification, theorem-proving, rl]
type: concept
first_seen: cs329a/20
sources:
  - course: cs329a
    lecture: "20"
    timestamps: ["15:35", "17:41", "20:39", "22:20"]
---
# Self-Verification

DeepSeekMath-V2's automated loop where a generator writes proofs, a verifier finds issues without reference solutions and scores them 0, 0.5, or 1, and a meta-verifier checks the verifier. Generator and verifier improve each other. Built on DeepSeek-V3 models with a GRPO-style RL loop, it reached almost 42% proof score at best-of-32 on IMO-ShortList 2024.

## Key Points from Sources

- **cs329a Lecture 20**

## Related Concepts

- [[Meta-Verification]] (uses) — Adds the meta-verifier to cut hallucinated issues
- [[Process Reward Model]] (contrasts with) — Avoids building step-level reward models by training a proof verifier
- [[Reinforcement Learning with Verifiable Rewards]] (contrasts with) — Goes beyond final-answer matching to check the derivation
