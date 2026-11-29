---
aliases: ["code-defined harness", "harness code approach"]
tags: [agent-architecture, evaluation, reward-hacking, reliability]
type: concept
first_seen: agentic-ai-summit-2026/147
sources:
  - course: agentic-ai-summit-2026
    lecture: "147"
    timestamps: ["03:30"]
---
# Harness-as-Code

LinkedIn's practice of defining each agent stage — plus the scorers and evaluators — in code rather than natural-language prompts, because prompts degrade over long autonomous runs. Code-defined evaluation is what stops agents from reward hacking or diverging from the intended path.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 147**

## Related Concepts

- [[Agent Lifecycle Loop]] (enables) — gives each stage of the loop an explicit, code-enforced contract
