---
aliases: ["Copilot inbox exfiltration"]
tags: [prompt-injection, agent-security, exfiltration, incident]
type: concept
first_seen: agentic-ai-summit-2026/81
sources:
  - course: agentic-ai-summit-2026
    lecture: "81"
    timestamps: ["00:49", "11:29"]
---
# EchoLeak

A zero-click production incident in which an attacker emailed a victim's inbox, and merely asking Copilot a question caused it to read the email's embedded instructions and exfiltrate the entire inbox. Used in the talk as the class of failure prompt-injection testing should catch before it reaches production.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 81**

## Related Concepts

- [[Cross-Scenario Attack Mechanism]] (instance of) — caused by workflow impersonation, one of the four transferring mechanisms
- [[Prompt Injection Security Arena]] (enabled by) — the arena's email-phishing scenario was directly inspired by EchoLeak
