---
aliases: ["Reflexion", "self-refine", "sequential refinement", "verbal reinforcement", "self-reflection agents", "Verbal Reinforcement Learning Agent", "Self-Reflection Learning", "Trajectory Refinement"]
tags: [search, reflection, agents, reasoning, memory, learning]
type: concept
first_seen: cmu-agents-f26/20
sources:
  - course: cmu-agents-f26
    lecture: "20"
    timestamps: ["23:50", "25:32", "28:20"]
  - course: cs329z
    lecture: "01"
    timestamps: ["35:05", "36:10", "37:15"]
  - course: cs329z
    lecture: "06"
    timestamps: ["37:38", "40:14", "40:37"]
  - course: llm-agents-f24
    lecture: "02"
    timestamps: ["29:43", "30:55", "31:15"]
---
# Reflexion

An agent pattern where an actor LLM produces a trajectory, an evaluator scores it (e.g. with unit tests), and a self-reflection LLM writes what went wrong. The trajectory and reflection are stored as episodic memory for later attempts. Ablations show the reflection itself, not only past trajectories, drives the gains, and it avoids pure self-critique failures by using external environment feedback.

## Key Points from Sources

- **cmu-agents-f26 Lecture 20**
- **cs329z Lecture 01**
- **cs329z Lecture 06**
- **llm-agents-f24 Lecture 02**

## Related Concepts

- [[Reward Model]] (related to) — The same verification signals used for selection can supply refinement feedback.
- [[ReAct]] (uses) — Improves on a ReAct-only agent
- [[Semantic Memory]] (related to) — Reflections are compressed, synthesized experience
- [[LLM Self-Correction Failure]] (contrasts with) — Pure intrinsic self-correction can hurt, Reflexion uses external feedback
- [[Evaluator-Optimizer]] (example of) — Evaluate trajectory, reflect, retry
- [[Memory Systems (Agentic Systems)]] (requires) — Reflexion insights are stored in and retrieved from long-term memory.
- [[Reinforcement Learning]] (alternative to) — Replaces scalar rewards and gradient updates with textual feedback and memory.
