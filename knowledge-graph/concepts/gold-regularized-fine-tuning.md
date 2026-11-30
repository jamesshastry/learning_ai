---
aliases: ["GOLD"]
tags: [fine-tuning, code-generation]
type: concept
first_seen: cs329a/08
sources:
  - course: cs329a
    lecture: "08"
    timestamps: ["05:44", "06:13"]
---
# GOLD Regularized Fine-Tuning

A fine-tuning regularization used in AlphaCode that adds likelihood-based token weights to the next-token loss, giving higher weight to higher likelihood tokens. It raises precision on meaningful patterns, which matters in code, where many different programs are correct.

## Key Points from Sources

- **cs329a Lecture 08**

## Related Concepts

- [[AlphaCode]] (component of) — Used in AlphaCode's fine-tuning stage
