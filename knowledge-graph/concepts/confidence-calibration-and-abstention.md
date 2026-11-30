---
aliases: ["knowing what it doesn't know", "abstention policy"]
tags: [calibration, rlhf, uncertainty, human-in-the-loop, evaluation, reliability]
type: concept
first_seen: cs224r/18
sources:
  - course: cs224r
    lecture: "18"
    timestamps: ["26:22", "27:05", "33:05"]
  - course: cs329a
    lecture: "08"
    timestamps: ["01:10:09", "01:10:41", "01:11:16"]
  - course: agentic-ai-summit-2026
    lecture: "153"
    timestamps: ["07:01"]
---
# Confidence Calibration and Abstention

Whether a model's confidence matches its accuracy. Pre-trained GPT-4 is well calibrated, but after PPO post-training it is much worse, plausibly because RLHF sharpens the distribution onto a mode and preferences reward confidence. Tian et al. (2023) get better calibration with verbalized confidence and multiple guesses.

## Key Points from Sources

- **cs224r Lecture 18**
- **cs329a Lecture 08**
- **agentic-ai-summit-2026 Lecture 153**

## Related Concepts

- [[RLHF]] (related to) — Post-training degrades calibration
- [[Human-AI Hybrid Teams]] (enables) — Better uncertainty estimates help human decisions
- [[Knowledge Gap Uncertainty Markers]] (related to) — A textual uncertainty signal as an alternative
- [[Oversight Economics]] (enables) — reliable abstention is what makes a targeted human-oversight policy affordable
