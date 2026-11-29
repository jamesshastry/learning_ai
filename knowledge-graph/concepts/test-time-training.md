---
aliases: ["TTT", "test time training"]
tags: [test-time-training, long-context, continual-learning, fast-weights]
type: concept
first_seen: agentic-ai-summit-2026/22
sources:
  - course: agentic-ai-summit-2026
    lecture: "22"
    timestamps: ["04:05"]
---
# Test-Time Training

A technique that embeds a tiny model inside the main model; at inference the inner model takes gradient steps on incoming sensory signals, compressing observed history into fast weights. It extends native context length 1000x to 8,000 time steps and lets the robot keep learning after deployment.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 22**

## Related Concepts

- [[Context Scaling]] (enables) — TTT is the mechanism that makes the 8,000-time-step context scaling curve possible.
- [[World Action Model]] (component of) — Applied on top of the world action model to give roughly five minutes of muscle memory.
