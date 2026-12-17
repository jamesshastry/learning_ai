---
aliases: ["DLLM cache"]
tags: [diffusion-llms, inference, caching]
type: concept
first_seen: cme295/08
sources:
  - course: cme295
    lecture: "08"
    timestamps: ["01:38:10", "01:39:08", "01:39:21"]
---
# dLLM-Cache

A prompt cache for diffusion LLMs. The prompt stays fixed, but bidirectional attention still changes its representations a little each step. Studies found that the change is small. So the cache refreshes rarely, at a rate the paper calls K_p. Accuracy sometimes rises when you do not update it, because new tokens may add noise to the prompt representation.

## Key Points from Sources

- **cme295 Lecture 08**

## Related Concepts

- [[KV Cache]] (related to) — Both reuse work, but bidirectional attention makes it approximate
- [[Diffusion Language Model]] (enables) — Each pass gets cheaper when the prompt is large
