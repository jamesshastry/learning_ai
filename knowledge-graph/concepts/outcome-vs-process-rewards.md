---
aliases: []
tags: [reinforcement-learning, rewards, evaluation]
type: concept
first_seen: cs329z/18
sources:
  - course: cs329z
    lecture: "18"
    timestamps: ["31:19", "31:51", "32:24"]
---
# Outcome vs. Process Rewards

Outcome rewards score only the final result, for example whether hidden tests pass or a database row shows the right status. Process rewards also score how the result was reached. Coding mostly uses outcome rewards, because process rewards get gamed under RL pressure, such as writing long paragraphs when rewarded for documentation.

## Key Points from Sources

- **cs329z Lecture 18**

## Related Concepts

- [[Reward Hacking]] (related to) — Process rewards and misaligned outcome rewards both get gamed
- [[tau-bench]] (related to) — Uses outcome checks on final database state
