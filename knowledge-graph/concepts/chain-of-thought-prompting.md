---
aliases: ["CoT", "Step-by-Step Reasoning", "CoT prompting", "reasoning traces", "step-by-step prompting", "let's think step by step", "Chain of Thought"]
tags: [application, theory, reasoning, prompting, training, chain-of-thought]
type: concept
first_seen: MIT15.773/09
sources:
  - course: MIT15.773
    lecture: "09"
    timestamps: ["20:00"]
  - course: cs312
    lecture: "14"
    timestamps: []
  - course: cs329a
    lecture: "01"
    timestamps: ["07:14", "08:23", "33:52"]
  - course: cs329a
    lecture: "04"
    timestamps: ["04:00", "10:02", "19:50"]
  - course: cs329z
    lecture: "01"
    timestamps: ["12:37", "28:58", "33:55"]
  - course: cs336
    lecture: "16"
    timestamps: ["15:00"]
  - course: llm-agents-f24
    lecture: "01"
    timestamps: ["12:05", "17:54", "22:03", "29:57"]
  - course: llm-agents-sp25
    lecture: "01"
    timestamps: []
  - course: agentic-ai-summit-2026
    lecture: "37"
    timestamps: ["06:49", "08:00"]
  - course: agentic-ai-summit-2026
    lecture: "60"
    timestamps: ["04:20", "05:01", "06:08"]
---
# Chain-of-Thought Prompting

Appending instructions such as "let's think about it", "break it down step by step", and "show all your work" to elicit intermediate reasoning text from models never trained to reason. Also included the trick of forcing output to begin with "First," so the model would commit to enumerating steps.

## Key Points from Sources

- **MIT15.773 Lecture 09**
- **cs312 Lecture 14**
- **cs329a Lecture 01**
- **cs329a Lecture 04**
- **cs329z Lecture 01**
- **cs336 Lecture 16**
- **llm-agents-f24 Lecture 01**
- **llm-agents-sp25 Lecture 01**
- **agentic-ai-summit-2026 Lecture 37**
- **agentic-ai-summit-2026 Lecture 60**

## Related Concepts

- [[Prompt Engineering]] (part of) — Chain-of-thought is an advanced prompt engineering technique
- [[In-Context Learning]] (related to) — CoT leverages in-context learning to produce explicit reasoning chains
- [[Circuit Complexity of Sequence Models]] (related to) — Moves beyond TC0
- [[Large Reasoning Models]] (prerequisite for) — Reasoning models produce and optimize their own chains
- [[Emergent Abilities]] (example of) — Only helps beyond a size threshold
- [[ReAct]] (prerequisite for) — ReAct adds actions and observations to the reasoning trace
- [[Hallucination]] (related to) — Primary CoT failure mode in the ReAct analysis
- [[Self-Consistency]] (prerequisite for) — Self-consistency samples multiple CoT paths
- [[ReAct]] (contrasts with) — ReAct adds actions and observations
- [[Transformer Architecture]] (related to) — Foundational concept in modern LLM development
- [[Self-Consistency]] (enables) — Chain-of-thought produces diverse reasoning paths that self-consistency can aggregate.
- [[Least-to-Most Prompting]] (related to) — Both are reasoning strategies using intermediate steps, with least-to-most adding decomposition.
- [[Top-Down Processing]] (instance of) — Chain of thought is Chi's canonical example of top-down, explanation-driven teaching.
- [[Next-Idea Prediction]] (enables) — Reasoning traces are what make next-idea prediction and cross-model distillation possible.
- [[Context Length Ceiling]] (contrasts with) — how much reasoning text can be produced was bounded by ~8,000 tokens
