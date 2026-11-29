---
aliases: ["conditional probability", "posterior update", "P(E2 | E1)", "conditional"]
tags: [bayes-theorem, conditional-probability, posterior, inference]
type: concept
first_seen: scientific-computing/111
sources:
  - course: scientific-computing
    lecture: "111"
    timestamps: ["08:27", "08:55", "09:01", "09:13", "09:44"]
  - course: scientific-computing
    lecture: "64"
    timestamps: ["12:42", "13:51"]
---
# Conditional Probability

P(x|y) = P(y|x) P(x) / P(y), where P(x) is the model distribution obtained by running the model under perturbed initial conditions and P(y|x) is the observation distribution. P(y) is a pure normalization and is dropped.

## Key Points from Sources

- **scientific-computing Lecture 111**
- **scientific-computing Lecture 64**

## Related Concepts

- [[Gaussian Assumption]] (composes) — Gaussian priors and likelihoods make the posterior analytically tractable
- [[Union and Intersection of Events]] (composes) — Defined in terms of the intersection of the two events.
- [[Bayes Theorem]] (prerequisite for) — Conditional probability is the basis for Bayes' theorem.
