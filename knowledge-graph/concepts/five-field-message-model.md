---
aliases: ["NLIP message model", "minimal JSON envelope"]
tags: [protocol-design, json, minimalism, message-envelope]
type: concept
first_seen: agentic-ai-summit-2026/87
sources:
  - course: agentic-ai-summit-2026
    lecture: "87"
    timestamps: ["04:44", "05:37"]
---
# Five-Field Message Model

NLIP's complete data model: a lightweight JSON message of five fields, three mandatory (content, format as text/structured/binary, and subformat refining the text language or binary encoding) plus two optional fields for a parsing hint and additional submessage content. Contrasted with A2A and MCP at roughly 60–99 fields in common use and 166–480 in their full data models.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 87**

## Related Concepts

- [[NLIP]] (component of) — defines what actually travels on the wire in NLIP
