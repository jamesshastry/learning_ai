---
aliases: ["per-agent sandbox", "single tenancy"]
tags: [security, sandboxing, multi-tenancy, agent-infrastructure]
type: concept
first_seen: agentic-ai-summit-2026/75
sources:
  - course: agentic-ai-summit-2026
    lecture: "75"
    timestamps: ["01:39"]
---
# Single-Tenant Sandboxing

Because agent workloads are generally untrusted, each agent instance must run in its own sandbox, and sandboxes cannot be shared without defeating their purpose. The consequence is that agent platforms lose most opportunities to amortize per-instance overhead across tenants.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 75**

## Related Concepts

- [[Idle Timeout Hold]] (enables) — single tenancy plus startup cost is what forces operators to hold pods idle
