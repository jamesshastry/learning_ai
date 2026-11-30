---
aliases: ["attention sinks"]
tags: [attention, long-context, transformer]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: []
  - course: cs312
    lecture: "13"
    timestamps: []
---
# Attention Sink

A pattern where most heads put heavy weight on a useless token such as the first token or [SEP], whose value is near zero. It arises because softmax rows must sum to one, so a head wanting a no-op must dump mass somewhere, and it comes with massive activations on that token. Evicting the sink's KV in sliding-window inference raised perplexity to 5,158.

## Key Points from Sources

- **cs312 Lecture 12**
- **cs312 Lecture 13**

## Related Concepts

- [[Self-Attention]] (part of) — Side effect of the sum-to-one softmax constraint
- [[Sigmoid Attention]] (contrasts with) — Removes the sink at equal loss
- [[KV Cache]] (related to) — Sink token must be kept in StreamingLLM eviction
- [[Gradient Decay Over Context Distance]] (related to) — Visible when inspecting the gradient profile
