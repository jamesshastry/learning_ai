---
aliases: ["consensus@k", "majority voting", "cons@k", "minimum Bayes risk", "consensus selection", "Majority Voting", "CoT-SC", "Majority@k", "self-consistency decoding", "majority-vote decoding", "Marginal Inference"]
tags: [evaluation, metrics, decoding, search, sampling, selection, inference, test-time-scaling, baseline, reasoning, test-time-compute, verification, prompting, optimization, theory]
type: concept
first_seen: cme295/07
sources:
  - course: cme295
    lecture: "07"
    timestamps: ["28:28", "51:55"]
  - course: cmu-agents-f26
    lecture: "20"
    timestamps: ["18:48", "19:16", "21:02"]
  - course: cs329a
    lecture: "02"
    timestamps: ["16:11", "18:04", "36:04"]
  - course: cs329a
    lecture: "03"
    timestamps: ["15:03", "33:38", "44:47"]
  - course: cs329a
    lecture: "04"
    timestamps: ["18:11", "18:26", "15:15"]
  - course: cs329a
    lecture: "05"
    timestamps: ["10:39", "11:03"]
  - course: cs329a
    lecture: "06"
    timestamps: ["05:02", "52:52", "1:03:15"]
  - course: cs329z
    lecture: "01"
    timestamps: ["34:18", "34:47"]
  - course: cs329z
    lecture: "02"
    timestamps: ["01:04:03", "01:04:27", "01:04:48"]
  - course: llm-agents-f24
    lecture: "01"
    timestamps: ["46:25", "47:07", "48:06", "49:54"]
---
# Self-Consistency

When no verifier exists, sample the model several times on the same problem and use agreement as the verifier, taking the most frequent answer (for example $18 beating $26 across samples). Accuracy improves with the number of samples. With a hard verifier, plain repeated sampling instead scales the chance that at least one sample is correct.

## Key Points from Sources

- **cme295 Lecture 07**
- **cmu-agents-f26 Lecture 20**
- **cs329a Lecture 02**
- **cs329a Lecture 03**
- **cs329a Lecture 04**
- **cs329a Lecture 05**
- **cs329a Lecture 06**
- **cs329z Lecture 01**
- **cs329z Lecture 02**
- **llm-agents-f24 Lecture 01**

## Related Concepts

- [[Pass@k]] (contrasts with) — Majority vote needs no verifier, unlike pass@k
- [[LLM-as-Judge]] (enables) — Majority vote over several judgments reduces judge noise
- [[Parallel Distill-Refine]] (related to) — Distillation generalizes consensus by feeding cross-candidate information into new attempts.
- [[Generation-Verification Gap]] (example of) — Falls far short of coverage
- [[Process Reward Model]] (contrasts with) — PRM outperforms voting as N grows
- [[Chain-of-Thought Prompting]] (composes) — Majority voting over CoT samples
- [[ReAct]] (composes) — Fall-back hybrids between the two methods
- [[LLM-as-Judge]] (related to) — The two scores are summed
- [[Chain-of-Thought Prompting]] (uses) — Samples several CoT reasoning paths
- [[Test-Time Compute]] (example of) — Trades samples for accuracy
- [[Chain-of-Thought Prompting]] (requires) — Self-consistency requires intermediate reasoning steps to generate diverse paths.
- [[Chain-of-Thought Decoding]] (related to) — Both leverage multiple generation paths; CoT decoding explores via top-k tokens.
