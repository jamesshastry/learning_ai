---
aliases: ["Reward Frequency"]
tags: [games, rewards]
type: concept
first_seen: cs234/14
sources:
  - course: cs234
    lecture: "14"
    timestamps: ["42:35", "44:42", "47:48"]
---
# Reward Density

How often outcomes carry informative learning signal; in Go with a single terminal 0/1 reward, it is how often games are won. Mismatched opponents give near-zero or saturated reward, but an equally strong self-play opponent gives about half wins, informative for estimating improvements.

## Key Points from Sources

- **cs234 Lecture 14**

## Related Concepts

- [[Sparse Reward]] (contrasts with) — Self-play makes sparse terminal rewards effectively dense
- [[Self-Play]] (related to) — A matched opponent supplies informative reward
