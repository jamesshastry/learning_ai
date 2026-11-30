---
aliases: ["MoE", "sparse MoE", "sparse models", "Sparse Mixture of Experts", "sparse mixture of experts", "sparse gating"]
tags: [architecture, efficiency, moe, scaling, capacity, data-efficiency, overfitting, optimization, distributed-training, mixture-of-experts, model-architecture, sparse-gating]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["30:39", "32:19", "34:12"]
  - course: cs294-agentic-f25
    lecture: "02"
    timestamps: ["16:04"]
  - course: cs312
    lecture: "14"
    timestamps: []
  - course: cs312
    lecture: "15"
    timestamps: []
  - course: cs312
    lecture: "17"
    timestamps: []
  - course: cs312
    lecture: "18"
    timestamps: []
  - course: cs336
    lecture: "04"
    timestamps: ["34:25", "35:31"]
  - course: mit-6s191
    lecture: "09"
    timestamps: ["27:52", "29:31"]
  - course: agentic-ai-summit-2026
    lecture: "70"
    timestamps: ["12:45", "13:20"]
---
# Mixture of Experts

A layer made of multiple expert networks and a learned gate (router) that decides, per token, which experts to use and with what weight. Dense MoE runs every expert, while sparse MoE runs only the top-k experts, so y = sum over the top-k of G(x)_i * E_i(x). In LLMs the experts replace the FFN sublayer, which lets parameter count grow without growing per-token compute.

## Key Points from Sources

- **cme295 Lecture 02**
- **cs294-agentic-f25 Lecture 02**
- **cs312 Lecture 14**
- **cs312 Lecture 15**
- **cs312 Lecture 17**
- **cs312 Lecture 18**
- **cs336 Lecture 04**
- **mit-6s191 Lecture 09**
- **agentic-ai-summit-2026 Lecture 70**

## Related Concepts

- [[Load Balancing Loss]] (uses) — needed to prevent routing collapse during training
- [[Shared Experts]] (composes) — modern MoEs add always-on shared experts alongside routed ones
- [[Inference-Time Compute Scaling]] (complementary to) — MoE improves training efficiency; test-time scaling improves inference quality
- [[Expressivity]] (related to) — Adds parameters at constant compute
- [[Frozen and Random Routing]] (related to) — router ablations
- [[Layer Looping]] (contrasts with) — Opposite use of runtime and description length
- [[Data-Constrained Training]] (related to) — MoE without regularization overfits in this regime
- [[Overfitting]] (related to) — More experts means more capacity to overfit
- [[Expert Collapse]] (contrasts with) — MoE training must prevent expert collapse via load balancing
- [[Expert Parallelism]] (enables) — MoE provides natural sharding axis for distributed training
- [[Tensor Parallelism]] (related to) — Expert parallelism is a form of tensor parallelism specialized for MoE layers.
