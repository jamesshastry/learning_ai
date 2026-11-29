---
aliases: ["Gym API", "gymnasium", "env.step", "env.reset"]
tags: [simulation, rl, api, interface]
type: concept
first_seen: cs4756/14
sources:
  - course: cs4756
    lecture: "14"
    timestamps: []
---
# OpenAI Gym Interface

The standard Python API for RL environments. Key methods: reset(seed) returns (observation, info); step(action) returns (observation, reward, terminated, truncated, info); close(). Widely adopted across simulators (MuJoCo, PyBullet, ManiSkill). Each env.step() can internally take multiple physics simulation steps.

## Key Points from Sources

- **cs4756 Lecture 14**

## Related Concepts

- [[Physics Engine]] (related to) — Gym wraps physics engines in a standard RL interface
- [[MuJoCo]] (related to) — MuJoCo environments implement the Gym interface
