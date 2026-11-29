---
aliases: ["SUSE live patching", "kernel live patch"]
tags: [linux, patch-management, uptime]
type: concept
first_seen: agentic-ai-summit-2026/130
sources:
  - course: agentic-ai-summit-2026
    lecture: "130"
    timestamps: ["09:37", "48:29", "50:54"]
---
# Live Kernel Patching

Updating a running kernel, OpenSSL, or glibc without reboot by writing a trampoline into a small reserved header slot at the start of each compiled function, so the next call detours into the patched version in new memory. Supported for up to a year, aimed at systems like SAP that cannot be taken down.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 130**

## Related Concepts

- [[Patch Window Compression]] (enables) — removes reboot windows as a blocker to fast patching
