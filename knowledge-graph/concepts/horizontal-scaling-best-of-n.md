---
aliases: ["best-of-N selection", "best-of-n sampling", "best-of-n", "Best-of-n", "best of N", "parallel candidate generation", "Best-of-N Search"]
tags: [search, reranking, sampling, approximate-search, baseline, rlhf, inference-scaling, best-of-n, test-time-compute]
type: concept
first_seen: cmu-agents-f26/20
sources:
  - course: cmu-agents-f26
    lecture: "20"
    timestamps: ["17:21", "18:02", "22:24"]
  - course: cs221
    lecture: "05"
    timestamps: ["51:30", "55:00", "55:41"]
  - course: cs234
    lecture: "09"
    timestamps: ["11:45", "12:12"]
  - course: agentic-ai-summit-2026
    lecture: "118"
    timestamps: ["07:02", "07:31"]
---
# Horizontal Scaling (Best-of-N)

An approximate search that rolls out a policy n times and returns the lowest-cost solution. As n goes to infinity it converges to the optimum if the policy gives positive probability to every action, though it may need exponentially many samples. It is embarrassingly parallel and works well with an informed policy such as a language model.

## Key Points from Sources

- **cmu-agents-f26 Lecture 20**
- **cs221 Lecture 05**
- **cs234 Lecture 09**
- **agentic-ai-summit-2026 Lecture 118**

## Related Concepts

- [[Self-Consistency]] (contrasts with) — Best of N needs a scorer, while self-consistency uses agreement among samples.
- [[Rollout]] (uses) — Samples n independent rollouts
- [[Beam Search]] (contrasts with) — Stochastic and parallel, uses a policy as prior, whereas beam search is deterministic and uses costs
- [[Test-Time Compute]] (example of) — A simple way to spend extra inference compute
- [[Reward Model]] (uses) — The reward model acts as an external judge
- [[PPO]] (contrasts with) — Alternative that needs no policy training
- [[Agent Configuration Space]] (component of) — one of the execution-scaling dimensions of the space
- [[Token Efficiency]] (contrasts with) — same-model candidates versus candidates drawn from different models
