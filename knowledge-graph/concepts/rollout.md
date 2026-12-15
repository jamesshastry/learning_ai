---
aliases: ["trajectory sampling", "policy rollout", "Simulated Rollout", "autoregressive generation", "sequence rollout"]
tags: [search, reinforcement-learning, mdp, simulation, data, planning, monte-carlo, generation, autoregressive, language-models]
type: concept
first_seen: cs221/05
sources:
  - course: cs221
    lecture: "05"
    timestamps: ["53:08", "53:26"]
  - course: cs221
    lecture: "07"
    timestamps: ["20:20", "32:44"]
  - course: cs224r
    lecture: "01"
    timestamps: ["34:52", "35:07"]
  - course: cs234
    lecture: "14"
    timestamps: ["10:02", "12:27", "58:45"]
  - course: scientific-computing
    lecture: "114"
    timestamps: ["07:49", "07:57", "10:27"]
---
# Rollout

A simulation of a policy in an MDP. The policy picks an action in each state, the MDP samples a successor according to its probabilities, and the process repeats until an end state, producing a sequence of steps and a utility. The same policy yields different rollouts.

## Key Points from Sources

- **cs221 Lecture 05**
- **cs221 Lecture 07**
- **cs224r Lecture 01**
- **cs234 Lecture 14**
- **scientific-computing Lecture 114**

## Related Concepts

- [[Policy]] (uses) — Each step is chosen by the policy
- [[Horizontal Scaling (Best-of-N)]] (component of) — Best-of-n runs n rollouts
- [[Monte Carlo Policy Evaluation]] (prerequisite for) — Monte Carlo evaluation averages many rollouts
- [[Discount Factor]] (uses) — A rollout's utility is a discounted sum of rewards
- [[Trajectory]] (related to) — Its output
- [[Simple Monte Carlo Search]] (component of) — The basic building block of rollout search
- [[Policy-Value Network]] (contrasts with) — Value head replaces full rollouts at leaves
- [[Encoder-Decoder Architecture]] (enabled by) — the decoder output is looped back as the next input
