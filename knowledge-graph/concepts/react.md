---
aliases: ["Reason + Act", "reason plus act", "Reasoning and Acting", "Reason plus Act", "ReAct Framework"]
tags: [agents, reasoning, planning, tool-calling, prompting, acting, framework, application]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["01:24:41", "01:24:57", "01:25:39", "01:33:46"]
  - course: cmu-agents-f26
    lecture: "01"
    timestamps: ["24:25"]
  - course: cs329a
    lecture: "04"
    timestamps: ["01:56", "05:05", "09:00", "17:21"]
  - course: cs329a
    lecture: "05"
    timestamps: ["06:32", "07:41"]
  - course: cs329z
    lecture: "01"
    timestamps: ["14:13", "22:02", "31:38", "38:58"]
  - course: cs329z
    lecture: "06"
    timestamps: ["34:06", "35:52", "36:02"]
  - course: llm-agents-f24
    lecture: "02"
    timestamps: ["15:18", "16:00", "18:46", "23:38"]
---
# ReAct

An agent pattern that interleaves a reasoning thought before each action, described as chain of thought for agents. The original paper found prompting alone scaled poorly against parametric knowledge but fine-tuning on ReAct trajectories worked very well, and agentic post-training is now standard. Thoughts before actions remain the core loop of many agents, including Pi.

## Key Points from Sources

- **cme295 Lecture 06**
- **cmu-agents-f26 Lecture 01**
- **cs329a Lecture 04**
- **cs329a Lecture 05**
- **cs329z Lecture 01**
- **cs329z Lecture 06**
- **llm-agents-f24 Lecture 02**

## Related Concepts

- [[Function Calling]] (uses) — Act step executes tool calls
- [[Agentic Harness]] (part of) — Core loop of the harness
- [[Function Calling]] (enables) — Tool calls provide the actions in a ReAct trajectory.
- [[Grounding with Search]] (enables) — Observations from search calls anchor later reasoning
- [[Chain-of-Thought Prompting]] (contrasts with) — CoT reasons from internal state only, ReAct adds actions and observations
- [[Self-Consistency]] (composes) — ReAct and CoT-SC hybrids fall back on each other and beat both alone
- [[Environment-Grounded Search]] (prerequisite for) — LATS borrows environment feedback from ReAct
- [[Reflexion]] (prerequisite for) — Reflexion adds verbal self-reflection on top of ReAct-style agents
- [[CodeAct]] (prerequisite for) — CodeAct keeps the ReAct loop but makes actions code
- [[ReWOO]] (contrasts with) — ReWOO plans without interleaving observations
- [[Pi Agent Harness]] (component of) — Pi's agent loop is ReAct-style
- [[Chain-of-Thought Prompting]] (extends) — ReAct adds external actions to CoT's internal reasoning.
- [[Reasoning Agent]] (instantiation of) — ReAct is the prototypical reasoning agent paradigm.
