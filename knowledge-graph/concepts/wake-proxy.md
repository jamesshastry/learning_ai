---
aliases: []
tags: [deployment, efficiency]
type: concept
first_seen: cs329z/19
sources:
  - course: cs329z
    lecture: "19"
    timestamps: ["15:06", "15:11"]
---
# Wake Proxy

A small controller in the OpenClaw on-demand setup that sits between the CPU-hosted gateway and the GPU or cloud model. Status checks pass without waking the GPU; a new message or event wakes the model. This keeps an always-on agent cheap.

## Key Points from Sources

- **cs329z Lecture 19**

## Related Concepts

- [[Invisible Ambient Agent]] (part of) — Controls when the model is woken
