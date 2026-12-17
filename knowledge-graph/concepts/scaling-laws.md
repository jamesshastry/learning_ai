---
aliases: ["neural scaling laws", "Scaling Deep Learning", "AI Model Scaling", "compute-performance relationship", "Scaling Law", "compute-optimal scaling", "Neural Scaling Laws", "Power Law Scaling", "foundation scaling", "Neural Scaling Law"]
tags: [scaling, training, theory, architecture, optimization, infrastructure, language-models, compute, pre-training, experimental-methodology, scaling-laws, pretraining, foundation-models]
type: concept
first_seen: cme295/02
sources:
  - course: cme295
    lecture: "02"
    timestamps: ["19:57", "20:45"]
  - course: cs153
    lecture: "13"
    timestamps: ["05:40", "08:33", "10:49", "27:44"]
  - course: cs153
    lecture: "14"
    timestamps: ["47:15", "48:33", "49:30", "49:50", "50:03"]
  - course: cs221
    lecture: "17"
    timestamps: ["32:01", "34:00", "34:39"]
  - course: cs294-agentic-f25
    lecture: "01"
    timestamps: ["43:00", "45:00"]
  - course: cs312
    lecture: "01"
    timestamps: ["38:50", "38:57", "39:23"]
  - course: cs312
    lecture: "03"
    timestamps: ["21:40", "29:28", "30:13", "34:09", "35:20"]
  - course: cs312
    lecture: "04"
    timestamps: ["25:31", "26:35"]
  - course: cs329a
    lecture: "01"
    timestamps: ["02:39", "03:09", "04:13"]
  - course: cs336
    lecture: "01"
    timestamps: ["45:28", "46:20"]
  - course: mit-6s191
    lecture: "09"
    timestamps: ["05:51", "07:00"]
  - course: agentic-ai-summit-2026
    lecture: "22"
    timestamps: ["00:38"]
---
# Scaling Laws

Predictable, often log-log linear relationships between loss or error and data, model or compute scale, used as cheap proxies so small runs can predict large ones. The lecture treats them as experiment-efficiency tools, with history from Bell Labs (1993) through Hestness (2017) and Kaplan (2020). They need not exist, but pre-training is where they are cleanest.

## Key Points from Sources

- **cme295 Lecture 02**
- **cs153 Lecture 13**
- **cs153 Lecture 14**
- **cs221 Lecture 17**
- **cs294-agentic-f25 Lecture 01**
- **cs312 Lecture 01**
- **cs312 Lecture 03**
- **cs312 Lecture 04**
- **cs329a Lecture 01**
- **cs336 Lecture 01**
- **mit-6s191 Lecture 09**
- **agentic-ai-summit-2026 Lecture 22**

## Related Concepts

- [[Compute-Optimal Training]] (prerequisite for) — compute-optimal allocation refines how to spend compute under these laws
- [[Scale as Systems Lever]] (example of) — Model scaling is the canonical example of scale providing returns beyond consensus.
- [[Compute Shortage]] (related to) — Continued scaling and inference demand drive persistent compute shortages.
- [[Identity Trap in Science]] (contrasts with) — Certainty about scaling limits, tied to identity, held back a generation of scientists.
- [[IsoFLOP Curves]] (related to) — One fixed budget test does not show the full scaling trend.
- [[Compute-Optimal Training]] (related to) — Riachi points to Chinchilla for modeling this relationship.
- [[Pre-training]] (related to) — predicts returns on pre-training compute
- [[Large Language Model]] (enables) — motivates ever larger models
- [[Bitter Lesson]] (supports) — Scaling laws empirically validate that more compute yields better performance
- [[Small-Scale Model Organism]] (enables) — Why a small testbed is informative
- [[Validation Loss]] (uses) — Extrapolates this clean metric
- [[Scaling Ladder]] (uses) — Fit on a ladder of cheap runs and extrapolate
- [[Power Law]] (uses) — Tail of a sigmoid on a log axis
- [[Joint Data-Model Scaling Law]] (composes) — Two-variable form answering data versus model size
- [[Scaling Law Pitfalls]] (contrasts with) — Predictable on paper, fragile in practice
- [[Scaling Ladder Extrapolation]] (prerequisite for) — The fits behind the ladders
- [[Emergent Abilities]] (enables) — Scale brings unpredicted new behaviors alongside predictable loss
- [[Test-Time Compute]] (contrasts with) — Inference scaling is a second axis once pre-training scaling saturates
- [[Hyperparameter Transfer]] (enables) — Scaling laws require predictable hyperparameter behavior across scales
- [[Data Parallelism]] (motivates) — Scaling laws motivate the need for distributed training to handle more data.
