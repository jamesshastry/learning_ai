---
aliases: ["Encoding Channel"]
tags: [visualization, encoding, design]
type: concept
first_seen: cs347/13
sources:
  - course: cs347
    lecture: "13"
    timestamps: []
---
# Visual Encoding

A function that maps data fields onto the visual attributes of marks, for example nominal(county) to color or quantitative(population) to y. The "best" encoding depends on the perceptual effectiveness of an attribute for the data type, and two charts of one dataset differ only in their encodings.

## Key Points from Sources

- **cs347 Lecture 13**

## Related Concepts

- [[Graphical Marks]] (uses) — Encodings place data onto marks
- [[Visual Variables]] (uses) — The target of an encoding is a visual variable
- [[Levels of Measurement]] (uses) — Data type constrains which encodings are appropriate
- [[Vega-Lite]] (enables) — Vega-Lite specifications declare encodings directly
