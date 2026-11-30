---
aliases: ["Git Worktree Isolation"]
tags: [multi-agent, coordination, git, infrastructure]
type: concept
first_seen: cs329z/08
sources:
  - course: cs329z
    lecture: "08"
    timestamps: ["01:04:14", "01:04:40", "01:04:54"]
---
# Worktree Isolation

Giving each agent its own checkout and branch so agents do not edit the same working directory, then merging completed contributions, resolving conflicts, and testing the combined result. It reduces interference during execution but changes can diverge and add integration work.

## Key Points from Sources

- **cs329z Lecture 08**

## Related Concepts

- [[Multi-Agent Coordination]] (component of) — Clean workspace per agent
- [[CooperBench]] (related to) — Independent worktrees prevented agents from verifying peers' claims
