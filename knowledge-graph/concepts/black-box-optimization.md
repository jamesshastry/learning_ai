---
aliases: ["black box optimizer"]
tags: [optimization, reward-hacking, evals]
type: concept
first_seen: agentic-ai-summit-2026/160
sources:
  - course: agentic-ai-summit-2026
    lecture: "160"
    timestamps: ["03:19", "03:35"]
---
# Black Box Optimization

Optimization that treats the system as opaque and maximizes whatever eval it is given. Clark's central point is the symmetry of its strength and weakness: it will optimize any eval you give it, and it will blindly optimize any eval you give it — hence 99% accuracy on a 1%-fraud dataset by predicting no fraud.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 160**

## Related Concepts

- [[Bespoke Scientific Evals]] (enables) — the eval, not the optimizer, becomes the thing worth investing in
