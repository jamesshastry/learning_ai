---
aliases: ["agent loop", "perception-action loop", "sense-act loop", "perception-action cycle", "control loop", "looped goal", "Agent-Environment Loop", "Agentic Loop", "Goal-Directed Loop"]
tags: [agents, architecture, theory, autonomy, control, sensing, robotics, perception, robot-learning, agentic-ai, llm, tool-use, agent-orchestration, loops]
type: concept
first_seen: cmu-agents-f26/01
sources:
  - course: cmu-agents-f26
    lecture: "01"
    timestamps: ["15:33", "24:25"]
  - course: cs4756
    lecture: "02"
    timestamps: []
  - course: cs4756
    lecture: "03"
    timestamps: []
  - course: agentic-ai-summit-2026
    lecture: "110"
    timestamps: ["01:25", "23:04"]
  - course: agentic-ai-summit-2026
    lecture: "12"
    timestamps: ["02:13"]
---
# Perception-Action Loop

The fundamental closed loop in autonomous robotics: the robot continuously perceives its environment through sensors, processes that information, and acts through actuators, whose actions change the environment, which is then re-perceived. Closing this loop robustly is the central challenge of autonomous robotics.

## Key Points from Sources

- **cmu-agents-f26 Lecture 01**
- **cs4756 Lecture 02**
- **cs4756 Lecture 03**
- **agentic-ai-summit-2026 Lecture 110**
- **agentic-ai-summit-2026 Lecture 12**

## Related Concepts

- [[ReAct]] (related to) — ReAct is a language-model implementation of the loop.
- [[State Estimation]] (related to) — State estimation is the perception component of the loop
- [[Robot Control]] (related to) — Control is the action component of the loop
- [[Staged Robotic Pipeline]] (related to) — The staged pipeline implements the perception-action loop in four modules
- [[Markov Decision Process]] (related to) — The MDP formalism abstracts the perception-action loop as a state-action-reward cycle.
- [[Policy]] (related to) — The policy implements the action-selection component of the perception-action loop.
- [[Temporal Activity]] (enabled by) — each tool the loop calls is wrapped as an activity to make it durable
- [[Agent Complexity Hierarchy]] (enables) — multi-PR autonomy is expressed as PRs issued in service of a looped goal
