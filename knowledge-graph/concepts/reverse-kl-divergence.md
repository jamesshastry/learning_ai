---
aliases: ["reverse KL", "KL(S||T)"]
tags: [math, distillation]
type: concept
first_seen: cme295/04
sources:
  - course: cme295
    lecture: "04"
    timestamps: ["01:32:24", "01:33:06", "01:33:43"]
---
# Reverse KL Divergence

KL with the student as the governing distribution, sum_i s_i log(s_i/t_i). It is forgiving when the student puts little mass where the teacher has mass, but heavily penalizes student mass where the teacher has almost none. Combined with a lower-capacity student, this makes it mode-seeking. The original OPD paper mixed forward and reverse KL.

## Key Points from Sources

- **cme295 Lecture 04**

## Related Concepts

- [[KL Divergence]] (contrasts with) — Forward KL(T||S) is the classic distillation direction
- [[On-Policy Distillation]] (component of) — Standard OPD loss
