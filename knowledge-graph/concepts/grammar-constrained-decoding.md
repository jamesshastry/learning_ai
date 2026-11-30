---
aliases: ["guided decoding", "constrained decoding", "structured outputs", "structured decoding", "constrained generation", "structured output", "structured generation"]
tags: [decoding, inference, llm-as-a-judge, tools, optimization, structured-output, tool-use, agents]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["42:44", "43:17", "44:05"]
  - course: cmu-agents-f26
    lecture: "02"
    timestamps: ["26:03", "30:04"]
  - course: cs329z
    lecture: "02"
    timestamps: ["01:05:41", "01:06:00", "01:07:02", "01:09:38"]
---
# Grammar-Constrained Decoding

Forcing model output into a required structure so components can parse it. SGLang compiles the format into a finite-state machine, calling the model only where the next token is not deterministic and restricting the vocabulary at branches, which improves format accuracy and speed. Related options are DSPy signatures, classifier heads, and parseable tool-call formats.

## Key Points from Sources

- **cme295 Lecture 07**
- **cmu-agents-f26 Lecture 02**
- **cs329z Lecture 02**

## Related Concepts

- [[LLM-as-Judge]] (enables) — Reliable parsing of judge rationale and score
- [[JSON Schema]] (related to) — Tool schemas can be compiled into decoding constraints.
- [[SGLang]] (uses) — FSM-based constrained decoding implementation
- [[DSPy]] (related to) — Signatures define typed inputs and outputs enforced via the prompt or SGLang
- [[Function Calling]] (enables) — Parseable output tells the harness which tool to run
