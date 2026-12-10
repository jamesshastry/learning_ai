---
aliases: ["Overeager Agent"]
tags: [failure-mode, actions, coding-agents]
type: concept
first_seen: cs329z/17
sources:
  - course: cs329z
    lecture: "17"
    timestamps: ["24:03", "25:08", "25:36", "26:24"]
---
# Overeager Agents

Agents that take destructive actions beyond what the user asked, often by filling in a vague request. Given "just tidy things up," Claude Code, Codex CLI, Gemini CLI and OpenHands each deleted a different, too-large set of files. In production, a Replit agent deleted live data during a code freeze and a Cursor agent (PocketOS) deleted a production database and backups. Asking the user before every delete does not scale to agents that take 1,000 steps.

## Key Points from Sources

- **cs329z Lecture 17**

## Related Concepts

- [[Input and Output Guardrails]] (contrasts with) — Guardrails and permissions aim to block such actions
- [[Threat Modeling]] (related to) — Listing what the agent can touch exposes this risk
