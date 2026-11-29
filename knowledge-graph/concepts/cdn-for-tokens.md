---
aliases: ["AI Gateway", "Token Gateway"]
tags: [infrastructure, compute, optimization]
type: concept
first_seen: mse435/08
sources:
  - course: mse435
    lecture: "08"
    timestamps: ["18:24", "18:29", "18:47", "38:16"]
---
# CDN for Tokens

Vercel's AI Gateway, a category-defining product analogous to old-web CDNs (Akamai, Fastly) but for tokens instead of pages/pixels. It observes, secures, caches, fails over, and load-balances token streams from providers like Claude and Gemini — for example routing a trivial "thanks" to a smaller model instead of activating 300 GPUs, or serving from a semantic cache. It reuses ~95% of Vercel's existing CDN "rocket engine."

## Key Points from Sources

- **mse435 Lecture 08**

## Related Concepts

- [[Speed of Tokens]] (enables) — The gateway is the infrastructure that makes token-based consumption fast and reliable.
- [[Dogfooding Rocket Engine]] (example of) — AI Gateway is a flagship example of reusing existing Vercel infrastructure.
