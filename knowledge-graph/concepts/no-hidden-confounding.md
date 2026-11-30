---
aliases: ["Unconfoundedness"]
tags: [causal-inference, offline-rl]
type: concept
first_seen: cs234/10
sources:
  - course: cs234
    lecture: "10"
    timestamps: ["43:38", "45:08", "45:46"]
---
# No Hidden Confounding

All features that influenced the logged action choice must be present in the data. Otherwise, such as sicker patients getting a treatment for reasons not in the record, importance sampling is biased. It is common when actions are chosen by humans or are optional, and not an issue in simulators.

## Key Points from Sources

- **cs234 Lecture 10**

## Related Concepts

- [[Importance Sampling]] (prerequisite for) — Needed for unbiasedness
