---
aliases: ["YaRN", "RoPE frequency interpolation", "rotary position extension", "position interpolation"]
tags: [positional-encoding, long-context, architecture, training]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["24:55", "25:00", "27:21"]
  - course: cmu-agents-f26
    lecture: "03"
    timestamps: ["42:00", "45:02"]
---
# RoPE Extension

Methods such as YaRN that tweak RoPE's rotation frequencies so long position differences fall within the range of frequencies seen during short-context training. The target length is planned up front; the model is then trained with, and served using, the rescaled frequencies.

## Key Points from Sources

- **cme295 Lecture 03**
- **cmu-agents-f26 Lecture 03**

## Related Concepts

- [[RoPE]] (uses) — Keeps the RoPE mechanism but changes its frequencies
- [[Long-Context Training]] (enables) — Makes unseen long rotations learnable
- [[Long-Context Training]] (related to) — Position changes generally require training on appropriately long dependencies.
