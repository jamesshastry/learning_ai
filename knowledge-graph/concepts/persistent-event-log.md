---
aliases: ["Event Stream"]
tags: [context, openhands, architecture]
type: concept
first_seen: cs329z/06
sources:
  - course: cs329z
    lecture: "06"
    timestamps: ["59:07", "01:00:37", "01:01:21"]
---
# Persistent Event Log

A context-management pattern, shown with OpenHands, in which every user message, action, observation and tool response is appended as a tagged event to an immutable log. For each LLM call the input is rebuilt by filtering, grouping and converting events to messages, so compaction or truncation only changes rendering, not history. It also enables hooks for external observers.

## Key Points from Sources

- **cs329z Lecture 06**

## Related Concepts

- [[OpenHands]] (example of) — OpenHands event stream
- [[Observation Masking]] (enables) — Masking is implemented in the log-to-input converter
