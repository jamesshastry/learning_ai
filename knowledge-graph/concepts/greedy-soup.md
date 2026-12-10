---
aliases: []
tags: [weight-averaging, fine-tuning]
type: concept
first_seen: cs312/08
sources:
  - course: cs312
    lecture: "08"
    timestamps: ["11:25", "12:03", "17:58", "25:25"]
---
# Greedy Soup

A model soup built by sorting fine-tunes by performance and adding a member only if it improves the soup. It filters out poor members, which matters most when hyperparameters vary widely, and it beats every individual model in the model soups experiments.

## Key Points from Sources

- **cs312 Lecture 08**

## Related Concepts

- [[Model Soups]] (part of) — A selection rule for soups
