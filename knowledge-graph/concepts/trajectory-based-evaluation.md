---
aliases: ["Trajectory-Based Evaluation", "trajectory evaluation", "trajectory quality", "Trajectory Judging"]
tags: [llm-as-judge, agents, evaluation, agent-evaluation, trajectory-evaluation, reliability]
type: concept
first_seen: cs329z/15
sources:
  - course: cs329z
    lecture: "15"
    timestamps: ["01:02:10", "01:03:06", "01:09:32"]
  - course: agentic-ai-summit-2026
    lecture: "134"
    timestamps: ["01:17", "03:46", "06:57"]
---
# Trajectory-Based Evaluation

Having a language or vision-language model decide whether an agent's trajectory (screenshots, actions, final answer) succeeded, without access to unit tests. WebVoyager's GPT-4V judge agrees with humans 85.3% (kappa 0.70) and Pan et al. get 74.4-92.9% agreement with oracle checks, though models are not great at this out of the box.

## Key Points from Sources

- **cs329z Lecture 15**
- **agentic-ai-summit-2026 Lecture 134**

## Related Concepts

- [[LLM-as-Judge]] (example of) — Phase 3 judging human actions
- [[Agent-as-a-Judge]] (prerequisite for) — Judge that also inspects the environment
- [[Agent Failure Taxonomy]] (benchmark for) — efficiency failures are only measurable at the trajectory level
- [[Setup Tools]] (enabled by) — trajectory inspection was what revealed the variance benefit of setup tools
