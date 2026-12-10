---
aliases: ["F2P and P2P Tests", "FAIL_TO_PASS and PASS_TO_PASS"]
tags: [verification, testing, swe-bench]
type: concept
first_seen: cs329z/16
sources:
  - course: cs329z
    lecture: "16"
    timestamps: ["21:16", "21:23", "21:30"]
---
# Fail-to-Pass and Pass-to-Pass Tests

The two test sets SWE-bench uses to grade a patch. Fail-to-pass tests fail on the old code and must pass after the fix. Pass-to-pass tests already pass and must keep passing, so the patch does not break other behavior. Edge cases include tests that error because of an environment problem, such as a missing dependency.

## Key Points from Sources

- **cs329z Lecture 16**

## Related Concepts

- [[Execution Environment Construction]] (related to) — Broken environments make test outcomes undefined
- [[Code-Based Graders]] (part of) — Unit-test grading from the repository itself
