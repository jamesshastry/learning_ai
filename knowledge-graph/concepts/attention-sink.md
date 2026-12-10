---
aliases: ["attention sinks"]
tags: [attention, long-context, transformer]
type: concept
first_seen: cs312/12
sources:
  - course: cs312
    lecture: "12"
    timestamps: ["39:28", "40:39", "43:03", "44:03"]
  - course: cs312
    lecture: "13"
    timestamps: ["13:41", "22:12"]
---
# Attention Sink

A pattern where most heads in upper layers put heavy weight on a useless token, such as [SEP] in BERT or the first token in LLMs. Softmax weights must sum to one, so a head that wants to do nothing must dump its weight somewhere. Lower layers attend locally; the sink appears higher up, where the residual stream already has what the layer needs. Evicting the first token's KV entry in streaming inference makes perplexity blow up.

## Key Points from Sources

- **cs312 Lecture 12**
- **cs312 Lecture 13**

## Related Concepts

- [[Self-Attention]] (part of) — Side effect of the sum-to-one softmax
- [[Massive Activations]] (related to) — Huge position-0 activations that make the sink reachable
- [[Sigmoid Attention]] (contrasts with) — Removes the sink
- [[KV Cache]] (related to) — The sink token must be kept during cache eviction
- [[Gradient Decay Over Context Distance]] (related to) — Visible in the gradient profile
- [[Attention Residuals]] (related to) — Proposed as a depth-wise sink
