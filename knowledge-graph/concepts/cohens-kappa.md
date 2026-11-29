---
aliases: ["Cohen's kappa metric", "kappa statistic", "chance-corrected agreement"]
tags: [evaluation, human-evaluation, statistics]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["08:47", "12:36", "13:10"]
---
# Cohen's Kappa

A chance-corrected measure of inter-rater agreement, kappa = (Po - Pe) / (1 - Pe), where Po is the observed agreement rate and Pe is the agreement expected if raters answered at random with their empirical label proportions. It ranges from -1 to 1; around 0.8 indicates good agreement on subjective criteria. Needed because two random raters at p=0.5 already agree 50% of the time.

## Key Points from Sources

- **cme295 Lecture 07**

## Related Concepts

- [[LLM-as-a-Judge]] (prerequisite for) — Reliable human labels are needed to calibrate a judge
