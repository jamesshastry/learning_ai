---
aliases: ["Issue-Pull Request Pairs"]
tags: [data-sources, github-issues, human-signal]
type: concept
first_seen: cs329z/16
sources:
  - course: cs329z
    lecture: "16"
    timestamps: ["06:08", "10:02", "18:22"]
---
# Issue-PR Pairs

A GitHub issue (the problem) matched with the pull request that resolved it (an expert human solution, often with tests). Any dataset needs problems and labels, and GitHub already stores both. Linking them took real work, because the GitHub API made you download all issues and all PRs and connect them yourself.

## Key Points from Sources

- **cs329z Lecture 16**

## Related Concepts

- [[Human Signal as Supervision]] (part of) — PRs are humans encoding expertise as data
- [[Benchmark Contamination]] (related to) — Public pairs raised memorization worries
