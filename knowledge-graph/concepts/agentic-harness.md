---
aliases: ["harness", "agent harness", "agent runtime layer", "agentic harnesses", "the stuff around the model", "harness layer", "orchestration layer"]
tags: [agents, systems, harness, training, agentic-infrastructure, orchestration, platform, agentic-ai, ai-infrastructure, differentiation, agent-infrastructure, long-running-processes, enterprise, agent-harness, context]
type: concept
first_seen: cme295/06
sources:
  - course: cme295
    lecture: "06"
    timestamps: ["01:23:06", "01:23:25", "01:24:07"]
  - course: cme295
    lecture: "09"
    timestamps: ["01:31:55", "01:32:13", "01:32:29", "01:32:43"]
  - course: agentic-ai-summit-2026
    lecture: "07"
    timestamps: ["10:22", "13:12"]
  - course: agentic-ai-summit-2026
    lecture: "44"
    timestamps: ["06:26", "06:33"]
  - course: agentic-ai-summit-2026
    lecture: "45"
    timestamps: ["06:09", "10:05"]
  - course: own-your-intelligence-2026
    lecture: "02"
    timestamps: ["02:02", "02:24"]
---
# Agentic Harness

The prompts, tools, and system around a model. Harness optimization and prompt hill-climbing tune that system around a given model. Harnesses such as Codex or Pi are often fixed, though, so a new trend retrains the model to fit the harness instead. Jointly training model and harness has not been picked up yet, and Shervine only expects it to gain traction.

## Key Points from Sources

- **cme295 Lecture 06**
- **cme295 Lecture 09**
- **agentic-ai-summit-2026 Lecture 07**
- **agentic-ai-summit-2026 Lecture 44**
- **agentic-ai-summit-2026 Lecture 45**
- **own-your-intelligence-2026 Lecture 02**

## Related Concepts

- [[ReAct]] (composes) — The agent loop at the core of the harness
- [[Context Compaction]] (composes) — Harness decides how to compact context
- [[Minimal Agent Harness]] (related to) — Pi is cited as a minimalistic harness used to compare models
- [[Eval-Driven Development]] (related to) — Prompts and tools get adjusted against evals
- [[Second Brain (System of Record)]] (component of) — the system of record / experiment tracker is described as part of the new harness layer
- [[Long-Running Task Problem]] (component of) — Harness quality is what determines whether long-running agent tasks hold up.
- [[Agent-to-Agent Context Sharing]] (component of) — the harness is where cross-agent context routing has to be solved
- [[Verifier's Law]] (enables) — a good harness is how hard-to-verify long-horizon tasks become tractable
- [[Core Agent Loop]] (built on) — every harness is that loop plus insertions
- [[Middleware]] (customized by) — middleware is the mechanism by which harnesses differ from one another
