---
aliases: ["conditional probability", "posterior update", "P(E2 | E1)", "conditional", "bayes formula", "bayesian probability", "Bayes' Theorem", "Bayes Theorem"]
tags: [probability, foundations, bayes-theorem, conditional-probability, posterior, inference]
type: concept
first_seen: cs221/12
sources:
  - course: cs221
    lecture: "12"
    timestamps: ["13:28", "14:36", "39:01"]
  - course: scientific-computing
    lecture: "111"
    timestamps: ["08:27", "08:55", "09:01", "09:13", "09:44"]
  - course: scientific-computing
    lecture: "64"
    timestamps: ["12:42", "13:51"]
  - course: scientific-computing
    lecture: "64"
    timestamps: ["16:41", "18:01"]
---
# Conditional Probability

Conditioning on evidence means selecting the assignments that satisfy it, computing the probability of the evidence by summing what remains, and dividing by it. The division renormalizes the small selected probabilities so they sum to one.

## Key Points from Sources

- **cs221 Lecture 12**
- **scientific-computing Lecture 111**
- **scientific-computing Lecture 64**
- **scientific-computing Lecture 64**

## Related Concepts

- [[Probabilistic Inference]] (part of) — Core mechanical step of every query
- [[Einsum for Probability Tables]] (uses) — Selection tensors multiply into the joint
- [[Normal Distribution]] (composes) — Gaussian priors and likelihoods make the posterior analytically tractable
- [[Union and Intersection of Events]] (composes) — Defined in terms of the intersection of the two events.
- [[Independence]] (prerequisite for) — Independence and conditional probability lead into Bayes' theorem.
