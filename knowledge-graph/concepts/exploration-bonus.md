---
aliases: ["intrinsic rewards", "exploration bonus", "bonus term", "reward bonus", "count-based bonus", "Intrinsic Reward Exploration"]
tags: [exploration, meta-learning, bandits, optimism]
type: concept
first_seen: cs224r/13
sources:
  - course: cs224r
    lecture: "13"
    timestamps: ["01:08:09", "01:08:21"]
  - course: cs234
    lecture: "11"
    timestamps: ["44:31", "44:56", "01:12:33"]
  - course: cs234
    lecture: "13"
    timestamps: ["15:00", "01:02:34"]
---
# Exploration Bonus

Adding exploration rewards that encourage visiting new states or states that help distinguish dynamics and reward models across tasks (e.g. MAME). A related approach trains a model of dynamics and reward and collects data to make it accurate (MetaCURE). Both are easier to optimize than end-to-end exploration but can fail with distractors or complex high-dimensional dynamics.

## Key Points from Sources

- **cs224r Lecture 13**
- **cs234 Lecture 11**
- **cs234 Lecture 13**

## Related Concepts

- [[Exploration in Deep RL]] (example of) — Preview of next lecture
- [[Posterior Sampling]] (related to) — Alternative exploration strategies
- [[Upper Confidence Bound]] (component of) — The added bonus defines the upper bound
- [[Count-Based Exploration]] (related to) — Bonus derived from visit counts
- [[Upper Confidence Bound]] (related to) — Same optimism principle as bandits
