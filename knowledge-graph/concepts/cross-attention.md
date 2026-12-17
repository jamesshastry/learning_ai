---
aliases: ["encoder-decoder attention"]
tags: [attention, architecture, vision, multimodal]
type: concept
first_seen: cme295/01
sources:
  - course: cme295
    lecture: "01"
    timestamps: ["01:19:26", "01:20:09", "01:38:15"]
  - course: cme295
    lecture: "09"
    timestamps: ["47:04", "47:30", "47:50"]
---
# Cross-Attention

In this lecture, the less common way to mix image and text. The image stays separate, and each text token asks which image patches matter for its own representation. The common way is simpler, because patch vectors just enter the model as regular input tokens beside the text tokens.

## Key Points from Sources

- **cme295 Lecture 01**
- **cme295 Lecture 09**

## Related Concepts

- [[Self-Attention]] (contrasts with) — Q and K/V come from different sequences
- [[Encoder-Decoder Architecture]] (component of) — Bridges encoder and decoder
- [[vision_transformer]] (uses) — A ViT-based model makes the patch representations first
