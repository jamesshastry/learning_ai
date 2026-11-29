---
aliases: ["API trace self-optimization"]
tags: [cost-optimization, api-design, experiment-tracking]
type: concept
first_seen: agentic-ai-summit-2026/06
sources:
  - course: agentic-ai-summit-2026
    lecture: "06"
    timestamps: ["05:26", "06:15"]
---
# Self-Optimizing Tooling

Pointing the experiment tracker at its own API traces so it can find and remove waste. A kernel-optimization goal was set up purely to generate traces; stripping unused Slurm and Git fields from the get_experiment API made that call 50x cheaper and cut overall cost tenfold from ~$30/experiment.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 06**

## Related Concepts

- [[Lab API]] (extends) — The Lab was general enough to be applied to its own cost profile.
