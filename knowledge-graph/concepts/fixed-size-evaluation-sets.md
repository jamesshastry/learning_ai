---
aliases: ["evals", "benchmarks", "Vibe Bench", "agentic evals", "golden sets"]
tags: [evaluation, benchmarks, coding-agents, reliability, deployment, quality-assurance]
type: concept
first_seen: agentic-ai-summit-2026/11
sources:
  - course: agentic-ai-summit-2026
    lecture: "11"
    timestamps: ["00:44", "02:16"]
  - course: agentic-ai-summit-2026
    lecture: "34"
    timestamps: ["08:53", "14:33"]
---
# Fixed-Size Evaluation Sets

Evaluation that covers the full agent execution — task, trajectory, context, artifact, and verifier — run before an agent reaches any production context. The panel treats its absence as the leading cause of failed GenAI projects and notes that authoring good evals and golden sets is a distinct, teachable skill rather than a rename of QA and test coverage.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 11**
- **agentic-ai-summit-2026 Lecture 34**

## Related Concepts

- [[Production Trace Analysis]] (contrasts with) — Fixed evals cover a subset of capabilities; production signal grows with traffic.
- [[Organizational Resistance]] (contrasts with) — evals address the technical-confidence half of adoption; the rest is organizational
- [[Runtime Access Control for Agents]] (component of) — both are named preconditions for trustworthy enterprise agents
