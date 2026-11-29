---
aliases: ["S-box property", "substitution box structure"]
tags: [cryptography, aes, algebraic-structure]
type: concept
first_seen: agentic-ai-summit-2026/98
sources:
  - course: agentic-ai-summit-2026
    lecture: "98"
    timestamps: ["05:44"]
---
# AES S-Box Scale-and-Shift Structure

AES substitution takes an input, inverts it within a field, then scales and shifts it. Because scaling and shifting preserve the ratios inside a shape, the transformation leaks exploitable structure — the property the model identified and used to relate inputs to outputs without running the cipher.

## Key Points from Sources

- **agentic-ai-summit-2026 Lecture 98**
