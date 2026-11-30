---
aliases: ["matched controls"]
tags: [debugging, experimental-methodology]
type: concept
first_seen: cs312/03
sources:
  - course: cs312
    lecture: "03"
    timestamps: ["01:09:46", "01:11:09", "01:12:01", "01:15:48", "01:16:13"]
---
# Known-Good Controls

Debugging practice of comparing against a working baseline, such as a smaller run, so deviations in statistics localize. It also covers knowing what normal looks like, knowing your invariances (large weights under layer norm may be harmless), changing one thing at a time, and interpolating between a working and a broken model.

## Key Points from Sources

- **cs312 Lecture 03**

## Related Concepts

- [[Hyperparameter Attribution Problem]] (contrasts with) — Controls and one change at a time restore attribution
- [[Loss Curve Diagnostics]] (uses) — Compare curves against known-good runs
