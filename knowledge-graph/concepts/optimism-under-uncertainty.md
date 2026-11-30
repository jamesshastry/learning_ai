---
aliases: ["optimism in the face of uncertainty"]
tags: [exploration, theory, principle]
type: concept
first_seen: cs234/11
sources:
  - course: cs234
    lecture: "11"
    timestamps: ["37:08", "38:34", "39:01"]
  - course: cs234
    lecture: "12"
    timestamps: ["11:17", "13:14", "01:01:07"]
  - course: cs234
    lecture: "13"
    timestamps: ["12:22", "10:41"]
---
# Optimism Under Uncertainty

Act as if uncertain actions are as good as they plausibly could be, so that under-explored arms are tried. Adding an arbitrary constant bonus is optimistic about the empirical mean but not guaranteed to be optimistic about the true mean, so explicit confidence intervals are used. Thompson sampling is optimistic in a softer, probabilistic sense.

## Key Points from Sources

- **cs234 Lecture 11**
- **cs234 Lecture 12**
- **cs234 Lecture 13**

## Related Concepts

- [[Upper Confidence Bound]] (prerequisite for) — UCB formalizes optimism
- [[Exploration vs Exploitation]] (related to) — Resolves the tradeoff with a principle
- [[Optimistic Initialization]] (related to) — Simplest form of optimism
- [[Upper Confidence Bound]] (related to) — Bandit instance of the principle
- [[Posterior Sampling]] (contrasts with) — The other main exploration principle
