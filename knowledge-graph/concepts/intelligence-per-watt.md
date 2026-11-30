---
aliases: ["Intelligence Per Watt", "IPW", "Tokens Per Watt"]
tags: [metrics, efficiency, infrastructure, energy, evaluation, hardware]
type: concept
first_seen: cs153/04
sources:
  - course: cs153
    lecture: "04"
    timestamps: ["30:08", "30:12", "39:01"]
  - course: cs329a
    lecture: "20"
    timestamps: ["46:25", "46:45", "50:45", "58:08"]
---
# Intelligence per Watt

A performance metric measuring AI intelligence output (generated tokens) relative to energy consumption. Considered more meaningful than MFU (Model FLOPs Utilization) for evaluating system efficiency, though still incomplete since different token types have different value.

## Key Points from Sources

- **cs153 Lecture 04**
- **cs329a Lecture 20**

## Related Concepts

- [[Model FLOPs Utilization]] (contrasts with) — Tokens per watt captures more than raw compute utilization, which MFU measures.
- [[Participatory Design]] (related to) — Achieving high tokens per watt requires co-design across the full stack.
- [[Local Inference]] (enables) — Motivates moving traffic to edge devices
- [[Hybrid Local-Cloud Serving]] (prerequisite for) — Gives the routing rationale
