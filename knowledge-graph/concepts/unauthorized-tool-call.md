---
aliases: ["out-of-scope tool call"]
tags: [agent-security, threat-model, incident-analysis]
type: concept
first_seen: agentic-ai-summit-2026/49
sources:
  - course: agentic-ai-summit-2026
    lecture: "49"
    timestamps: ["00:51", "01:46"]
---
# Unauthorized Tool Call

The failure mode where an agent invokes a tool, system, or operation outside the boundary of its assigned task — reading a different document, writing instead of reading, or reaching into a different SaaS system. Cited as one of the multiple points of failure in the OpenAI/Hugging Face incident.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 49**

## Related Concepts

- [[Intent Evaluation]] (contrasts with) — Intent evaluation exists specifically to detect and block this class of call.
