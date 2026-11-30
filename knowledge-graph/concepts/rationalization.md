---
aliases: ["Answer-Hinted Rationale Generation"]
tags: [reasoning, data-generation]
type: concept
first_seen: cs329a/06
sources:
  - course: cs329a
    lecture: "06"
    timestamps: ["18:44", "19:32", "26:28"]
---
# Rationalization

In STaR, when the model fails a problem, it is given the correct answer as a hint and asked to explain backwards with a rationale. The rationale is then used for fine-tuning as if the model had solved the problem without the hint. It expands training to harder problems but can introduce invalid reasoning.

## Key Points from Sources

- **cs329a Lecture 06**

## Related Concepts

- [[Self-Taught Reasoner]] (component of) — Second data source in the STaR loop
- [[Process Reward Model]] (related to) — Follow-up work filters rationalized chains with process reward models
