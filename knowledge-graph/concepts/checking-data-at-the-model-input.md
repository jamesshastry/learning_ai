---
aliases: []
tags: [data, training]
type: concept
first_seen: cs153/14
sources:
  - course: cs153
    lecture: "14"
    timestamps: ["19:02", "19:15", "19:28", "19:43", "22:50"]
---
# Checking Data at the Model Input

Looking at the exact values that go right into the model, not just a few files in a zip. You put a breakpoint at the end of the data pipeline and rebuild the tensor. Then you check whether it still looks like the data you imagined.

## Key Points from Sources

- **cs153 Lecture 14**

## Related Concepts

- [[Data Pipeline]] (uses) — The check happens after every transformation in the pipeline.
- [[Pre-training]] (related to) — Pre-training data gets subsampled and spot checked this way.
- [[Failure Attribution to Data]] (prerequisite for) — You can only trace a failure to data if you know what the model saw.
