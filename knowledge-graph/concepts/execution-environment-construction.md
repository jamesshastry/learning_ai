---
aliases: ["Benchmark Environment Setup"]
tags: [benchmark-construction, environments, infrastructure]
type: concept
first_seen: cs329z/16
sources:
  - course: cs329z
    lecture: "16"
    timestamps: ["19:36", "20:22", "28:26", "29:38"]
---
# Execution Environment Construction

Building a runnable environment for each task so a model's patch can be applied and the tests run. For SWE-bench this meant installing years-old versions of hand-picked repositories, handling unsupported dependencies, and parsing many test frameworks. It took three to four months by hand (first with conda on a Slurm cluster, later Docker). Agents can now do much of it, as in SWE-smith.

## Key Points from Sources

- **cs329z Lecture 16**

## Related Concepts

- [[SWE-smith]] (related to) — Automates environment setup with an agent
- [[Agent Sandbox]] (related to) — Containerized environment where patches run
