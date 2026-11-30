---
aliases: ["distilling the planner into a policy", "teacher-student policy learning", "privileged learning"]
tags: [distillation, planning, teacher-student, good-practice, imitation]
type: concept
first_seen: cs224r/11
sources:
  - course: cs224r
    lecture: "11"
    timestamps: ["1:03:09", "1:03:20"]
  - course: cs4756
    lecture: "19"
    timestamps: []
---
# Policy Distillation

A two-stage training strategy where a teacher policy is first trained via RL and then a student policy is trained to imitate the teacher. Typically the teacher is state-based (an MLP mapping full or privileged state to actions) and the student is vision-based (a CNN plus MLP mapping images, or a proprioceptive history, to actions). Distillation lets the student inherit a strong policy while relying only on onboard sensors, as in legged locomotion where a privileged-information teacher is distilled into a proprioception-only student with an automatic terrain curriculum.

## Key Points from Sources

- **cs224r Lecture 11**
- **cs4756 Lecture 19**

## Related Concepts

- [[Model-Based Planning]] (related to) — Amortizes the planner's cost
- [[Imitation Learning]] (related to) — The student is trained by imitating the teacher policy
- [[End-to-End Visuomotor Policy]] (related to) — Distillation is a good practice for producing vision-based visuomotor policies
