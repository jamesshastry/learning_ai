---
aliases: ["reinforcement learning on reasoning traces", "thought optimization"]
tags: [reinforcement-learning, planning, task-specification]
type: concept
first_seen: agentic-ai-summit-2026/21
sources:
  - course: agentic-ai-summit-2026
    lecture: "21"
    timestamps: ["04:51", "05:37"]
---
# RL-Optimized Thoughts

Training the reasoning step with reinforcement learning so it proposes several candidate textual sub-commands and selects the one the robot is most likely to succeed at, effectively spoon-feeding an out-of-distribution task like "put the hammer on the plate."

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 21**

## Related Concepts

- [[Embodied Test-Time Compute]] (component of) — optimizes the thoughts that test-time compute generates
- [[Robot Foundation Model]] (contrasts with) — an off-the-shelf VLM like Gemini plans badly because it has no model of robot competence
