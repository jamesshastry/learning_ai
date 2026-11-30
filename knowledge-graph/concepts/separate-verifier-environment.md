---
aliases: ["separate verifier mode"]
tags: [isolation, infrastructure, safety]
type: concept
first_seen: cs329z/10
sources:
  - course: cs329z
    lecture: "10"
    timestamps: ["40:32", "41:14", "41:24"]
---
# Separate Verifier Environment

A Harbor mode in which the agent works in one container and emits artifacts, that container is killed, and a fresh verifier container receives the artifacts and runs tests. It prevents lingering agent processes from tampering and must also guard against arbitrary code execution when the artifact is code.

## Key Points from Sources

- **cs329z Lecture 10**

## Related Concepts

- [[Reward Hacking]] (related to)
- [[Agent Sandbox]] (uses)
