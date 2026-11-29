---
aliases: ["Kubernetes RuntimeClass"]
tags: [kubernetes, sandboxing, isolation]
type: concept
first_seen: agentic-ai-summit-2026/75
sources:
  - course: agentic-ai-summit-2026
    lecture: "75"
    timestamps: ["02:39"]
---
# Runtime Class

A Kubernetes extension point that lets an operator define what kind of sandbox a pod runs in. The default is a Docker-style OCI container, but gVisor and micro-VM runtime classes exist, and the extensibility invites research into new sandbox technologies for untrusted agent code.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 75**

## Related Concepts

- [[Single-Tenant Sandboxing]] (enables) — runtime classes are how a per-agent isolation boundary is chosen in Kubernetes
