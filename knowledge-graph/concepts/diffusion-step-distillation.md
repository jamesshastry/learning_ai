---
aliases: ["few-step distillation", "Flash Dreams"]
tags: [diffusion-llms, distillation, inference, real-time-inference, diffusion, efficiency]
type: concept
first_seen: cme295/08
sources:
  - course: cme295
    lecture: "08"
    timestamps: ["01:41:01", "01:41:22", "01:42:21", "01:42:32"]
  - course: agentic-ai-summit-2026
    lecture: "59"
    timestamps: ["10:52", "11:51", "12:26"]
---
# Diffusion Step Distillation

Training a student to do in one step what a teacher does in two. The loss compares the student's token distribution with the teacher's richer one, since the teacher saw the intermediate tokens. Repeating the trick halves the step count each time. You stop when quality is still good. One cited paper reached about 10 steps.

## Key Points from Sources

- **cme295 Lecture 08**
- **agentic-ai-summit-2026 Lecture 59**

## Related Concepts

- [[Diffusion Language Model]] (enables) — Fewer passes for the same answer
- [[Distillation]] (example of) — A teacher's two steps become a student's one step
- [[Causal Video Diffusion]] (enables) — makes the causal generator fast enough to be driven interactively
