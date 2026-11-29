---
aliases: ["option", "semi-MDP", "options"]
tags: [options-framework, hierarchical-rl, temporal-abstraction]
type: concept
first_seen: cs4756/26
sources:
  - course: cs4756
    lecture: "26"
    timestamps: []
---
# options_framework

A formal framework (Sutton et al. 1999) that represents a temporally extended action as a triple o = (I_o, π_o, β_o):
  - I_o: initiation set — states in which option o may be selected
  - π_o(a|s): intra-option policy — primitive actions taken while o is active
  - β_o(s) ∈ [0,1]: termination condition — probability of ending o at state s
The high-level policy π_Ω selects among available options; each option then runs its intra-option policy until termination fires.


## Key Points from Sources

- **cs4756 Lecture 26**

## Related Concepts

- [[temporal_abstraction]] (related to)
- [[hierarchical_decision_making]] (related to)
- [[termination_condition]] (related to)
