---
aliases: ["language-space planning", "LLM task planning", "language decomposition"]
tags: [language-grounding, hierarchical-rl, LLM-planning]
type: concept
first_seen: cs4756/26
sources:
  - course: cs4756
    lecture: "26"
    timestamps: []
---
# task_planning_language_space

An approach in which natural-language subtask instructions serve as the high-level action space. An LLM (or VLM) proposes a sequence of language instructions; each instruction is mapped to an executable low-level skill. Examples: SayCan (grounded via value functions), PALO (grounded via behavior-cloning loss over few-shot demonstrations).


## Key Points from Sources

- **cs4756 Lecture 26**

## Related Concepts

- [[saycan]] (related to)
- [[palo]] (related to)
- [[hierarchical_decision_making]] (related to)
