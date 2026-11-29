---
aliases: ["learning from demonstration", "LfD", "behavioral cloning", "IL", "BC", "imitation learning", "supervised imitation"]
tags: [algorithm, model-free, decision-making, imitation-learning]
type: concept
first_seen: cs4756/01
sources:
  - course: cs4756
    lecture: "01"
    timestamps: []
  - course: cs4756
    lecture: "20"
    timestamps: []
---
# Imitation Learning

A family of ML approaches that learn robot policies by imitating expert demonstrations rather than through trial-and-error reward optimization. Includes behavioral cloning (supervised regression from observation to action) and more advanced methods that address distribution shift (DAgger and variants). Particularly relevant for robot learning because it avoids the need to specify reward functions and can leverage human demonstrations collected via teleoperation. Covered in two lectures in the Model-Free Decision Making module.

## Key Points from Sources

- **cs4756 Lecture 01**
- **cs4756 Lecture 20**

## Related Concepts

- [[Robot Learning]] (part of) — Imitation learning is a primary ML technique in robot learning
- [[Reinforcement Learning]] (contrasts with) — IL learns from demonstrations rather than reward signals; avoids exploration but inherits expert behavior distribution and suffers from distribution shift
- [[Robot Control]] (enables) — IL produces control policies directly from demonstrations
- [[DAgger]] (contrasts with) — DAgger fixes BC's compounding-error problem by iteratively querying the expert on learner states
- [[Distribution Shift]] (related to) — BC's O(εT²) error stems from covariate shift off the training distribution
