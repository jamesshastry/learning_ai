---
aliases: ["forward chaining"]
tags: [logic, inference, algorithm]
type: concept
first_seen: cs221/15
sources:
  - course: cs221
    lecture: "15"
    timestamps: ["01:06:12", "01:06:49", "01:07:06"]
---
# Forward Inference

The procedure that repeatedly picks formulas in the KB, applies any matching inference rule, and adds the conclusion until the KB stops changing. KB derives f (written with a single-bar turnstile) if f is eventually added. With modus ponens, Rain, Rain implies Wet and Wet implies Slippery yield Wet and then Slippery.

## Key Points from Sources

- **cs221 Lecture 15**

## Related Concepts

- [[Modus Ponens]] (uses) — Applies rules like modus ponens
- [[Model Checking]] (contrasts with) — Syntactic derivation rather than enumeration of models
