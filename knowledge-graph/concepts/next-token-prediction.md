---
aliases: ["NTP", "next token prediction", "autoregressive language modeling", "Autoregressive Language Modeling"]
tags: [language-models, training-objective, foundations, pretraining, objective, llm-fundamentals, training, llm]
type: concept
first_seen: cs221/17
sources:
  - course: cs221
    lecture: "17"
    timestamps: ["17:10", "23:54", "24:14"]
  - course: cs221
    lecture: "20"
    timestamps: ["11:03", "12:09"]
  - course: cs312
    lecture: "02"
    timestamps: []
  - course: cs329z
    lecture: "02"
    timestamps: ["04:08", "05:07", "36:08", "37:30"]
  - course: mit-6s191
    lecture: "06"
    timestamps: ["46:26", "47:02"]
---
# Next-Token Prediction

A language model assigns a probability to a token sequence as the product of each token's probability given all previous tokens, computed in practice as a sum of log-probabilities for numerical stability. Because it models the whole sequence it is called generative and can be sampled. It is trained with cross-entropy loss, the negative log-probability of the true next token.

## Key Points from Sources

- **cs221 Lecture 17**
- **cs221 Lecture 20**
- **cs312 Lecture 02**
- **cs329z Lecture 02**
- **mit-6s191 Lecture 06**

## Related Concepts

- [[Autoregressive Language Modeling]] (enables) — sampling the predicted token drives generation
- [[Multi-Task Learning]] (enables) — one objective teaches many tasks
- [[Masked Language Modeling]] (contrasts with) — predicts the middle, not the next token
- [[Perplexity]] (uses) — Quality is measured by next-token loss
- [[Large Language Model]] (component of) — The base objective of language models
- [[Cross-Entropy Loss]] (uses) — Scored with negative log-likelihood
- [[Teacher Forcing]] (uses) — Training conditions on the true prefix
- [[Decoder-Only Transformer]] (uses) — The transformer computes the next-token distribution
- [[Sampling Temperature]] (prerequisite for) — Sampling strategies operate on the next-token distribution
