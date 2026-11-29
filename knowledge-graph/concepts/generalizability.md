---
aliases: ["open-world generalization", "robot generalization", "generalization"]
tags: [core-challenge, generalization, open-world]
type: concept
first_seen: cs4756/01
sources:
  - course: cs4756
    lecture: "01"
    timestamps: []
---
# Generalizability

The capability of a robot to operate effectively across diverse environments, tasks, and instruction modalities not seen during training. Structured along three levels of open-world generalization: environment-level (new objects, scenes, layouts), behavior-level (new tasks or skill compositions), and instruction-level (new modalities: language, gamepad, gesture, demonstration video). Analogous to how large language models generalize across text domains. The second primary axis of the robot learning North Star goal.

## Key Points from Sources

- **cs4756 Lecture 01**

## Related Concepts

- [[Dexterity]] (contrasts with) — Generalizable systems often sacrifice task-specific precision; central design tension
- [[Open-World Generalization Levels]] (part of) — Environment-, behavior-, and instruction-level generalization are the three structured sub-problems
- [[Data Flywheel]] (prerequisite for) — Scaling generalization requires data at a scale that current robotics data collection cannot easily provide
