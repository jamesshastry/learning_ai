---
aliases: ["SayCan", "do as i can not as i say"]
tags: [language-grounding, hierarchical-rl, LLM-planning]
type: concept
first_seen: cs4756/26
sources:
  - course: cs4756
    lecture: "26"
    timestamps: []
---
# saycan

Ahn et al., CoRL 2022. A framework for language-conditioned robot planning that selects skills based on two scores:
  - "Say" (useful): LLM score p(skill | instruction) — relevance to the task
  - "Can" (feasible): value function score V(skill, s) — physical executability
The combined score argmax p_LLM(skill|instr) · V(skill, s) selects the next skill greedily, then the process repeats after execution.


## Key Points from Sources

- **cs4756 Lecture 26**

## Related Concepts

- [[task_planning_language_space]] (related to)
- [[hierarchical_decision_making]] (related to)
