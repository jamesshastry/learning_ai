---
aliases: ["CoT", "Step-by-Step Reasoning", "step-by-step prompting", "let's think step by step"]
tags: [application, theory, reasoning, prompting, chain-of-thought]
type: concept
first_seen: MIT15.773/09
sources:
  - course: MIT15.773
    lecture: "09"
    timestamps: ["20:00"]
  - course: llm-agents-f24
    lecture: "01"
    timestamps: ["12:05", "17:54", "22:03", "29:57"]
  - course: llm-agents-sp25
    lecture: "01"
    timestamps: []
  - course: agentic-ai-summit-2026
    lecture: "60"
    timestamps: ["04:20", "05:01", "06:08"]
---
# Chain-of-Thought Prompting

Appending instructions such as "let's think about it", "break it down step by step", and "show all your work" to elicit intermediate reasoning text from models never trained to reason. Also included the trick of forcing output to begin with "First," so the model would commit to enumerating steps.

## Key Points from Sources

- **MIT15.773 Lecture 09**
- **llm-agents-f24 Lecture 01**
- **llm-agents-sp25 Lecture 01**
- **agentic-ai-summit-2026 Lecture 60**

## Related Concepts

- [[Prompt Engineering]] (part of) — Chain-of-thought is an advanced prompt engineering technique
- [[In-Context Learning]] (related to) — CoT leverages in-context learning to produce explicit reasoning chains
- [[Self-Consistency]] (enables) — Chain-of-thought produces diverse reasoning paths that self-consistency can aggregate.
- [[Least-to-Most Prompting]] (related to) — Both are reasoning strategies using intermediate steps, with least-to-most adding decomposition.
- [[Context Length Ceiling]] (contrasts with) — how much reasoning text can be produced was bounded by ~8,000 tokens
