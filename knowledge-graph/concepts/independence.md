---
aliases: ["marginal independence", "independent events", "statistical independence", "independent random variables"]
tags: [probability, graphical-models, independence, multi-dimensional]
type: concept
first_seen: cs221/13
sources:
  - course: cs221
    lecture: "13"
    timestamps: ["59:56", "01:00:03", "01:03:13", "01:05:54"]
  - course: scientific-computing
    lecture: "64"
    timestamps: ["15:26", "16:07"]
  - course: scientific-computing
    lecture: "65"
    timestamps: ["20:56"]
---
# Independence

Two random variables A and B are independent iff P(a, b) = P(a) P(b) for all values. In a Bayesian network, disconnected nodes are independent, but so are the two parents of a collider A -> C <- B because summing the local conditional over C gives 1. A directly connected pair, or a common-cause pair, is not independent.

## Key Points from Sources

- **cs221 Lecture 13**
- **scientific-computing Lecture 64**
- **scientific-computing Lecture 65**

## Related Concepts

- [[Conditional Independence]] (contrasts with) — Collider is marginally independent but conditionally dependent; common cause is the reverse
- [[Bayesian Network]] (related to) — Independence is read off graph structure
- [[Conditional Probability]] (contrasts with) — Under independence the conditional probability reduces to the unconditional one.
- [[Covariance]] (related to) — Independent variables have zero covariance.
- [[Random Variable]] (related to) — A relationship defined between two or more random variables.
