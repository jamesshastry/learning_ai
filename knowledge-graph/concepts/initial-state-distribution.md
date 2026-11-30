---
aliases: ["rho", "reset distribution", "start state distribution", "curriculum start states"]
tags: [mdp, initialization, distribution, policy-gradients, exploration, robotics]
type: concept
first_seen: cs4756/03
sources:
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: cs4756
    lecture: "08"
    timestamps: []
---
# Initial State Distribution

The distribution over initial states from which the agent begins each episode. By default, all episodes start from the same or similar initial state, which can cause the policy to get stuck in a local optimum if that starting point leads to a misleading reward gradient. Using a diverse or strategically chosen reset distribution — such as initializing near the goal state or sampling broadly across the state space — exposes the agent to different gradient signals and helps escape local optima. Running REINFORCE from different start states is a practical heuristic for mitigating the local optima problem in robotics (e.g., placing the robot near the Ring of Fire delivers direct +100 reward signal).

## Key Points from Sources

- **cs4756 Lecture 03**
- **cs4756 Lecture 08**

## Related Concepts

- [[Trajectory]] (part of) — The initial state distribution determines how each trajectory begins.
- [[Dynamics Model]] (related to) — The initial state distribution rho is sometimes considered part of the transition model.
- [[Local Optima in Policy Gradients]] (mitigates) — Diverse start states prevent gradient from concentrating on suboptimal behavior
- [[REINFORCE]] (improves) — A good reset distribution improves REINFORCE exploration without algorithm change
