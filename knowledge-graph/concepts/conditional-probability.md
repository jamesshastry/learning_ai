---
aliases: ["conditional probability", "posterior update", "P(E2 | E1)", "conditional", "bayes formula", "bayesian probability"]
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
  - course: scientific-computing
    lecture: "64"
    timestamps: ["16:41", "18:01"]
---
# Conditional Probability

Bayes' theorem computes P(EN given H) as P(H given EN) times P(EN) divided by the sum over all mutually exclusive events of P(H given EN) times P(EN), often used to estimate a probability that cannot be computed directly.

## Key Points from Sources

- **scientific-computing Lecture 111**
- **scientific-computing Lecture 64**
- **scientific-computing Lecture 64**

## Related Concepts

- [[Normal Distribution]] (composes) — Gaussian priors and likelihoods make the posterior analytically tractable
- [[Union and Intersection of Events]] (composes) — Defined in terms of the intersection of the two events.
- [[Independence]] (prerequisite for) — Independence and conditional probability lead into Bayes' theorem.
