---
aliases: ["DGM"]
tags: [self-improvement, agents, evolutionary]
type: concept
first_seen: cs329z/09
sources:
  - course: cs329z
    lecture: "09"
    timestamps: ["1:15:50", "1:16:09", "1:16:56"]
---
# Darwin Gödel Machine

A self-improving coding agent (Zhang et al., 2026) that maintains an archive of agent versions as repo commits. It picks parents to self-modify in proportion to benchmark score and inversely to their number of children, evaluates the children, and adds them to the tree. It found harness features such as context compaction. Both self-modification and open-ended exploration were critical in ablations.

## Key Points from Sources

- **cs329z Lecture 09**

## Related Concepts

- [[Self-Improvement]] (example of) — The agent edits its own code
- [[Meta Harness]] (related to) — Both optimize agent harness code
