---
aliases: ["global vs per-org vs per-customer feedback"]
tags: [personalization, context, fine-tuning, feedback]
type: concept
first_seen: own-your-intelligence-2026/01
sources:
  - course: own-your-intelligence-2026
    lecture: "01"
    timestamps: ["18:37", "19:14"]
---
# Hierarchy of Pertinence

A scoping rule for feedback: globally true information, such as a tool call that repeatedly fails, should be trained into the model; narrow preferences, such as one user never wanting a sub-agent used, belong in context at the per-org or per-customer level.

## Key Points from Sources

- **own-your-intelligence-2026 Lecture 01**

## Related Concepts

- [[Model vs Harness Routing]] (operationalizes) — gives a concrete criterion for the weights-versus-context decision
