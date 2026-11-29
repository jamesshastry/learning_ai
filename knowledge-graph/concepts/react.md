---
aliases: ["Reason + Act", "reason plus act", "Reasoning and Acting", "ReAct Framework"]
tags: [agents, reasoning, planning, framework, application]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["01:24:41", "01:24:57", "01:25:39", "01:33:46"]
  - course: cmu-agents-f26
    lecture: "01"
    timestamps: ["24:25"]
  - course: llm-agents-f24
    lecture: "02"
    timestamps: ["15:18", "16:00", "18:46", "23:38"]
---
# ReAct

A paradigm formalized in 2023 in which an agent observes the current state, plans actions, acts by running tools, and observes the result, looping until satisfied before answering. The steps are largely learned in training, and the recap after each tool call is required reasoning even in non-reasoning models. Coding agents are built on this loop.

## Key Points from Sources

- **cme295 Lecture 06**
- **cmu-agents-f26 Lecture 01**
- **llm-agents-f24 Lecture 02**

## Related Concepts

- [[Function Calling]] (uses) — Act step executes tool calls
- [[Agentic Harness]] (part of) — Core loop of the harness
- [[Function Calling]] (enables) — Tool calls provide the actions in a ReAct trajectory.
- [[Chain-of-Thought Prompting]] (extends) — ReAct adds external actions to CoT's internal reasoning.
- [[Reasoning Agent]] (instantiation of) — ReAct is the prototypical reasoning agent paradigm.
