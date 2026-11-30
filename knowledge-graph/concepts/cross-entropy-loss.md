---
aliases: ["cross entropy", "Negative Log-Likelihood Loss", "negative log likelihood loss", "Cross-Entropy", "Softmax Loss", "Log Loss", "Negative Log-Likelihood"]
tags: [loss-functions, information-theory, objective, loss, training, theory]
type: concept
first_seen: cs221/03
sources:
  - course: cs221
    lecture: "03"
    timestamps: ["1:00:00", "1:01:06", "1:03:38", "1:05:33"]
  - course: cs312
    lecture: "01"
    timestamps: ["44:37", "44:45", "45:00"]
  - course: cs312
    lecture: "02"
    timestamps: []
  - course: cs312
    lecture: "17"
    timestamps: []
  - course: cs4756
    lecture: "04"
    timestamps: []
---
# Cross-Entropy Loss

Per-example loss for multi-class classification: L_i = -log(exp(s_{y_i}) / sum_j exp(s_j)), where s_j are raw class scores (logits) and y_i is the correct class index. Equivalent to applying a softmax to the logits and taking the negative log of the correct class probability. Averaged over N examples to give total data loss.

## Key Points from Sources

- **cs221 Lecture 03**
- **cs312 Lecture 01**
- **cs312 Lecture 02**
- **cs312 Lecture 17**
- **cs4756 Lecture 04**

## Related Concepts

- [[Binary Cross-Entropy]] (related to) — The K = 2 case recovers the logistic loss
- [[One-Hot Encoding]] (uses) — The target label is a one-hot distribution
- [[Maximum Likelihood Estimation]] (example of) — Minimizing it maximizes the probability of the target class
- [[Validation Loss]] (related to) — Measured on held-out data
- [[Autoregressive Factorization]] (uses) — Summed over per-token conditionals
- [[Perplexity]] (related to) — Perplexity is exp of this loss
- [[Next-Token Prediction]] (component of) — The scoring rule for the task
- [[KL Divergence]] (related to) — Cross-entropy minus entropy equals KL
- [[Entropy]] (contrasts with) — Lower bounded by entropy
- [[Softmax]] (related to) — Cross-entropy loss applies softmax to logits before computing the negative log-probability
- [[Regularization]] (related to) — Regularization loss is added to the data loss (cross-entropy) for the total training objective
