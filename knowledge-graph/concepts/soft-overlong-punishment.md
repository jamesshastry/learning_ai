---
aliases: ["Overlong Reward Shaping"]
tags: [reinforcement-learning, length-control]
type: concept
first_seen: cs329a/06
sources:
  - course: cs329a
    lecture: "06"
    timestamps: ["58:41", "59:01", "59:58"]
---
# Soft Overlong Punishment

A gradual penalty on tokens for responses that grow too long and risk truncation. Truncated reasoning chains inject noise into RL, so this stabilizes training. The alternative is to increase context length over the RL loop. It was paired with overlong filtering in the ablation.

## Key Points from Sources

- **cs329a Lecture 06**

## Related Concepts

- [[DAPO]] (component of) — One of the four DAPO techniques
- [[Entropy Collapse]] (related to) — Both are monitored RL stability issues
