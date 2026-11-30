---
aliases: ["Hard-to-Verify Domains", "verifiable domain", "non-verifiable domain", "Non-Verifiable Domains"]
tags: [verification, rewards, limits, reinforcement-learning, evaluation]
type: concept
first_seen: cs329a/20
sources:
  - course: cs329a
    lecture: "20"
    timestamps: ["35:13", "36:26", "37:35", "38:16"]
  - course: agentic-ai-summit-2026
    lecture: "154"
    timestamps: ["02:58"]
---
# Verifiable vs. Open-Ended Domains

Settings where rewards are very slow or subjective, such as chip design simulation, wet-lab experiments, and creative writing. RL needs hundreds to thousands of fast reward evaluations, so these domains resist it. A common workaround is a reward model trained on offline simulation data, at the risk of inaccuracy and reward hacking.

## Key Points from Sources

- **cs329a Lecture 20**
- **agentic-ai-summit-2026 Lecture 154**

## Related Concepts

- [[Reward Hacking]] (related to) — Slightly wrong modeled rewards invite exploitation
- [[Reinforcement Learning with Verifiable Rewards]] (contrasts with) — Outside the regime where cheap verifiers exist
