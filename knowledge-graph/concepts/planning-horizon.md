---
aliases: ["Prediction Horizon", "H_p"]
tags: [model-predictive-control, planning]
type: concept
first_seen: cs4756/11
sources:
  - course: cs4756
    lecture: "11"
    timestamps: []
---
# Planning Horizon

The number of future steps H_p over which MPC plans at each replanning cycle, where H_p <= T (total episode length). A shorter H_p reduces uncertainty (model errors do not compound as much) but makes the controller more greedy (myopic). A longer H_p is more farsighted but harder to optimize and more susceptible to compounding model errors. In continuous action spaces, the planning search space is |A|^{H_p}.

## Key Points from Sources

- **cs4756 Lecture 11**

## Related Concepts

- [[Model Predictive Control]] (part of) — H_p is the primary design knob of MPC — it defines how far into the future each planning cycle looks.
- [[Execution Horizon]] (related to) — H_c <= H_p; H_c determines how many of the H_p planned steps are actually executed.
