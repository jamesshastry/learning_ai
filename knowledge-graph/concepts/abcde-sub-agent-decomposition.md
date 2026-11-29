---
aliases: ["ABCDE system", "workflow-inspired sub-agents"]
tags: [medical-imaging, multi-agent-systems, clinical-workflows, parallel-agents]
type: concept
first_seen: agentic-ai-summit-2026/93
sources:
  - course: agentic-ai-summit-2026
    lecture: "93"
    timestamps: ["11:09", "11:52"]
---
# ABCDE Sub-Agent Decomposition

A chest X-ray interpretation architecture in which an orchestrator dispatches sub-agents modeled on the clinical ABCDE imaging workflow (airway, breathing, and so on) in parallel, with a synthesizer combining their potentially conflicting results into a course of action.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 93**

## Related Concepts

- [[Multi-Agent Orchestrator]] (extends) — Applies the same orchestrator-plus-subagents pattern to radiology, adding a synthesizer.
