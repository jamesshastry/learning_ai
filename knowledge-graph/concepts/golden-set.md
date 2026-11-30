---
aliases: ["golden test set"]
tags: [evals, measurement, quality]
type: concept
first_seen: config-2026/09
sources:
  - course: config-2026
    lecture: "09"
    timestamps: ["05:49", "05:52", "06:19"]
---
# Golden Set

A large collection of test cases that the generation system is run through repeatedly, with a metric attached to each case. It lets the team isolate where output went wrong, reprompt and course-correct. Meta paired it with a goalpost of at least 80% high-accuracy, production-ready prototypes that use every component they should.

## Key Points from Sources

- **config-2026 Lecture 09**

## Related Concepts

- [[Custom Evaluations (Evals)]] (example of) — a domain-specific eval set for design generation
- [[Eval-Driven Development]] (part of) — measure, reprompt and re-measure against a fixed bar
- [[Iterative Refinement]] (enables) — measurement makes each iteration targeted
