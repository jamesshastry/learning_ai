---
aliases: ["dspy", "Declaratively Self-Improving Python"]
tags: [frameworks, workflows, prompt-optimization, framework, optimization, programming]
type: concept
first_seen: cs329z/05
sources:
  - course: cs329z
    lecture: "05"
    timestamps: ["09:13", "10:07", "41:31"]
  - course: llm-agents-f24
    lecture: "05"
    timestamps: ["15:46", "15:56", "16:04"]
---
# DSPy

A library for programming (not prompting) LLM systems around three ideas: signatures that define typed inputs and outputs, modules that say how to fulfil them, and optimizers that improve prompts or weights from data and a metric. It sits in the workflow part of the agency spectrum but also ships agent modules such as dspy.ReAct and dspy.RLM.

## Key Points from Sources

- **cs329z Lecture 05**
- **llm-agents-f24 Lecture 05**

## Related Concepts

- [[Signatures]] (composes) — Signatures are the input/output contract layer
- [[DSPy Module]] (composes) — Modules define how inference is done
- [[Prompt Optimizer]] (composes) — Optimizers improve prompts and weights given data and a metric
- [[LangGraph]] (contrasts with) — DSPy is built around Python control flow plus optimization; LangGraph around graph orchestration
- [[Compound AI Systems]] (enables) — DSPy provides the programming abstraction for building compound AI systems.
- [[MePro Optimizer]] (contains) — MePro is one of several optimizers available in DSPy.
