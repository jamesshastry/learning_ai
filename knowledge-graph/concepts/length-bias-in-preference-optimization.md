---
aliases: []
tags: [dpo, failure-mode]
type: concept
first_seen: cs234/09
sources:
  - course: cs234
    lecture: "09"
    timestamps: ["45:10", "45:44", "53:20"]
---
# Length Bias in Preference Optimization

Humans slightly prefer longer answers, and DPO amplifies this, pushing response length far outside the data distribution under every regularization level. Large DPO runs have been seen to become verbose and unable to stop, an instance of the model extrapolating that longer is always better.

## Key Points from Sources

- **cs234 Lecture 09**

## Related Concepts

- [[Reward Hacking]] (example of) — Exploits an in-data correlation
- [[DPO]] (related to) — Observed in DPO-trained models
