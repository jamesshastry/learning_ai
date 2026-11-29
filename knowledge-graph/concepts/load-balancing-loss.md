---
aliases: ["load balancing auxiliary loss", "auxiliary loss", "auxiliary balancing loss", "expert balancing"]
tags: [moe, training, regularization, architecture]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["36:36", "37:37", "38:33"]
  - course: cs336
    lecture: "04"
    timestamps: ["01:04:18", "01:06:00"]
---
# Load Balancing Loss

An auxiliary MoE training loss that pushes the fraction of tokens routed to each expert toward uniform, countering routing collapse, where early-favored experts get all the updates ("rich get richer"). It has the form N * sum_i f_i * P_i. The token fraction f_i is held constant with stop-grad, and gradients flow through the routing probability P_i.

## Key Points from Sources

- **cme295 Lecture 02**
- **cs336 Lecture 04**

## Related Concepts

- [[Mixture of Experts]] (component of) — standard part of training sparse MoE LLMs
- [[Expert Collapse]] (contrasts with) — Primary defense against expert collapse
