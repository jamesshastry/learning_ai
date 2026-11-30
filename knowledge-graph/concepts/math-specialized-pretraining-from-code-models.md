---
aliases: ["DeepSeekMath Corpus Training"]
tags: [pretraining, data-curation, math]
type: concept
first_seen: cs329a/06
sources:
  - course: cs329a
    lecture: "06"
    timestamps: ["41:51", "42:29", "43:23"]
---
# Math-Specialized Pretraining from Code Models

DeepSeekMath's priming recipe: start from a code-pretrained model and continue pretraining on carefully curated math pages mined from Common Crawl, rather than arXiv. This gave wider coverage and many more tokens, and code-to-math transfer helped reasoning and tool use.

## Key Points from Sources

- **cs329a Lecture 06**

## Related Concepts

- [[Group Relative Policy Optimization]] (prerequisite for) — A strong domain-primed base model is needed before RL
- [[Supervised Fine-Tuning]] (prerequisite for) — Math instruction tuning precedes the RL stage
