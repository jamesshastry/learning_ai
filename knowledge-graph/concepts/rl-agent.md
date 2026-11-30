---
aliases: ["RL algorithm"]
tags: [reinforcement-learning]
type: concept
first_seen: cs221/08
sources:
  - course: cs221
    lecture: "08"
    timestamps: ["15:19", "16:13", "20:48", "23:38"]
---
# RL Agent

An object with two methods, get_action(state) and incorporate_feedback(state, action, reward, next_state, is_end). Unlike a static policy, it can change over time by using feedback to update its internal policy. It is not an LLM agent.

## Key Points from Sources

- **cs221 Lecture 08**

## Related Concepts

- [[Reinforcement Learning]] (component of) — The agent is the learner in the RL loop
