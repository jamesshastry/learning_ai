---
aliases: ["PALO", "temporal representation alignment"]
tags: [language-grounding, few-shot, hierarchical-rl]
type: concept
first_seen: cs4756/26
sources:
  - course: cs4756
    lecture: "26"
    timestamps: []
---
# palo

Myers & Zheng et al., ICRA 2025. Adapts a pretrained policy to new long-horizon tasks using few demonstrations. A VLM generates candidate language decompositions z_{1:K}; the best decomposition is selected by minimizing behavior-cloning loss:
  z*_{1:K} = argmin_{z_{1:K}} Σ_t ||â_t - a_t||²
where â_t is the policy's predicted action under instruction z and a_t is the demonstration action.


## Key Points from Sources

- **cs4756 Lecture 26**

## Related Concepts

- [[task_planning_language_space]] (related to)
- [[hierarchical_decision_making]] (related to)
