---
aliases: ["Code as Action"]
tags: [agents, acting, code, architecture, software-engineering]
type: concept
first_seen: cs329z/06
sources:
  - course: cs329z
    lecture: "06"
    timestamps: ["45:29", "46:47", "48:01"]
  - course: llm-agents-f24
    lecture: "06"
    timestamps: ["37:00", "39:00"]
---
# CodeAct

An agent pattern in which the model writes executable code as its action, with tools exposed as callable functions, rather than emitting one JSON or text tool call per turn. Loops, conditionals and built-ins like min can run inside one program, giving higher success rates and fewer turns across tested models. It is still ReAct-style, since the model can write more code after seeing results.

## Key Points from Sources

- **cs329z Lecture 06**
- **llm-agents-f24 Lecture 06**

## Related Concepts

- [[ReAct]] (uses) — Same thought-act-observe loop with code actions
- [[Progressive Disclosure]] (related to) — Used to avoid exposing too many tools
- [[OpenHands]] (used in) — CodeAct is the action representation used in OpenHands.
- [[Function Calling]] (alternative to) — CodeAct replaces JSON-based tool calls with executable Python code.
