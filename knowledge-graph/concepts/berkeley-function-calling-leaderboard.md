---
aliases: ["BFCL", "function calling benchmark"]
tags: [evaluation, benchmark, tools, benchmarks, function-calling, small-language-models]
type: concept
first_seen: cs329z/04
sources:
  - course: cs329z
    lecture: "04"
    timestamps: ["01:15:35", "01:15:54", "01:16:18"]
  - course: agentic-ai-summit-2026
    lecture: "141"
    timestamps: ["03:57"]
---
# Berkeley Function Calling Leaderboard

A live leaderboard for function-calling ability. It combines AST-based offline evaluation, execution of functions, and state-based evaluation for multi-step and multi-turn calls, over real-world datasets in Python, C++, Java, SQL and more. It covers multiple and parallel functions and relevance detection, where the model should decline if no function fits.

## Key Points from Sources

- **cs329z Lecture 04**
- **agentic-ai-summit-2026 Lecture 141**

## Related Concepts

- [[AST Sub-Tree Matching]] (uses) — Offline correctness check
- [[Function Calling]] (related to) — Benchmarks function-calling quality
- [[tau-bench]] (contrasts with) — Single-call and multi-step versus conversational tool-agent-user
