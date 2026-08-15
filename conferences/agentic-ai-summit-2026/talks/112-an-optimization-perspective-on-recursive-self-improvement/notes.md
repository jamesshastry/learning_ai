---
type: Talk Notes
title: "An Optimization Perspective on Recursive Self Improvement"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "112"
speaker: Ian Fischer
speaker_org: Poetic
session_type: talk
video: https://youtube.com/watch?v=2FZtNtU9RNQ
tags: [recursive-self-improvement, optimization, meta-learning, agentic-systems, benchmarks, superintelligence, llm-systems]
timestamp: 2026-08-13T00:00:00Z
---

# An Optimization Perspective on Recursive Self Improvement

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Ian Fischer (Poetic)
**Video:** [YouTube](https://youtube.com/watch?v=2FZtNtU9RNQ)

## TL;DR
Ian Fischer, co-founder and co-CEO of Poetic, argues that "recursive self-improvement" is routinely misused — it is neither any iterative improvement loop (that lacks recursion) nor exclusively the retraining of LLM parameters (that is too narrow) — and that the correct reading requires both properties: improvements at each step must drive the next round, and the system must target itself. He maps the RSI landscape on two axes (cheap vs. expensive, genuine RSI vs. plain iterative optimization) and contrasts the well-funded LLM-centric quadrant, where each step costs a full training run, with a systems-oriented view where the LLM is merely one improvable component. Poetic's approach, the "self-optimizing optimizer," starts from a general-purpose optimizer that needs only measurable feedback (not gradients, not even quantitative signals) and then points that optimizer at itself, so each RSI step costs an inference run rather than a training run. Fischer claims the resulting Poetic Meta System sets state of the art fully automatically on a wide range of public benchmarks with zero human intervention — on half of them in domains the team had never worked on, using older and cheaper models than the previous SOTA holder — which is why the company now says static benchmarks are "dead" for it. The closing thesis: the next phase transition in AI will come from a system that invents its own improvements.

## Key Takeaways
- RSI requires *both* "recursive" (each improvement drives the next round) and "self" (the system improves itself, not some other target); dropping either gives you something else.
- Common usage of RSI is simultaneously too permissive (ordinary iterative improvement loops get called RSI) and too restrictive (only LLM-parameter updates count) — many other components of an intelligent system are improvable.
- The landscape splits on cost (cheap/expensive) and authenticity (real RSI vs. iterative optimization). Anthropic, OpenAI, and Google occupy the expensive-but-genuine quadrant because every step requires training an LLM from scratch.
- Poetic places itself in the cheap-and-genuine quadrant: its loop compounds, and each RSI step costs only an inference run. Nearby neighbors — Darwin Gödel Machines and SICA — are also cheap and genuine but narrower, targeting coding; the MiniMax harness trains on some of its own generated data.
- Anthropic's "AI that builds itself" (Claude inside Claude Code improving Claude) is only *partial* RSI because humans remain in the loop; Anthropic itself does not count them, and has signaled it is headed toward removing them.
- The automated AI scientist / auto-research pattern (hypothesize → implement → measure → write paper → store) is typically *not* RSI at all, because it does not target any part of its own system. The fix is to point it at the LLM inside its own loop — which makes it far more expensive.
- A general-purpose optimizer relies on no specialized signal such as gradients; it needs only measurable feedback from the target. This is more general than black-box optimizers like hill climbing because the feedback need not even be quantitative (rubric evaluations, reasoning targets all qualify).
- Turning that into RSI needs just two properties: the optimizer must be general-purpose, and it must emit feedback about its own performance — which every optimizer can do. Fischer is explicit that this does *not* work if "optimizer" means Adam or SGD.
- Empirically, the Poetic Meta System reached SOTA automatically with zero human interventions and usually quickly; on half the benchmarks, in domains never worked on before, it did so using older, cheaper models (typically Fable 5) than the prior SOTA holder.
- Poetic is a ~10-person team (ex-Google DeepMind, Apple, Microsoft, Amazon, ByteDance) founded about 18 months prior, with early results in reasoning, knowledge extraction, and coding; it has moved from benchmarks to early customers.

## Detailed Notes

### 00:02 — Poetic: a startup built entirely around RSI
Fischer opens with the company rather than the theory. Poetic was founded roughly a year and a half earlier and is focused entirely on recursive self-improvement — "building AI that improves itself." In under a year the team went from nothing to a system that automatically sets state of the art across a wide variety of major public benchmarks. The team is ten scientists and engineers drawn mostly from Google DeepMind, plus Apple, Microsoft, Amazon, and ByteDance. Early results were in reasoning, knowledge extraction, and coding.

### 00:49 — Defining RSI precisely: two letters do all the work
He then slows down to define the term, noting that of the three letters only two matter. *Recursive* means the new improvements at each step drive the next round of improvements. *Self* means the system improves itself rather than some other target. *Improvement* is trivial — everyone is doing improvement of some sort. The R and the S come as a pair; without both you are not doing the right thing. The pedantry is deliberate: he argues common usage of RSI is *both* too permissive and too restrictive. Too permissive, because some approaches described as RSI are just a standard iterative improvement loop. Too restrictive, because other commentators insist it only counts if you are improving the parameters of a large language model — ignoring the many other pieces of an intelligent system that can be improved quite effectively.

### 02:06 — Why RSI matters: compounding beats human-driven progress
Fischer calls RSI the most important frontier in AI research, on the grounds that improvements in a real RSI system *compound*. This should lead to superintelligence much more quickly than human-driven improvement can, for the obvious reason that humans do not become inexorably smarter while improving models — but RSI systems can.

### 02:35 — The two-axis landscape
He splits RSI approaches on two axes: cheap (top) to expensive (bottom) on the Y axis, and not-really-RSI / standard iterative optimization (left) to genuine RSI (right) on the X. The upper right — cheap and genuine — is the desirable quadrant, and Poetic claims it non-arbitrarily: its loop compounds, and each RSI step costs only an inference run rather than a training run for an LLM. The lower right holds the best-funded efforts and matches what most people picture when they say RSI: the LLM-centric perspective where Anthropic, OpenAI, and Google are investing heavily. Those are genuinely RSI, but they require training an LLM from scratch at every step. Poetic has a few neighbors in the upper right — Darwin Gödel Machines and SICA, both genuine and cheap but narrower in that they primarily target coding, and the MiniMax harness, which trains on some of its own generated data.

### 04:00 — LLM-centric vs. systems-oriented partitions
The same landscape partitions horizontally into two philosophies. The bottom half is LLM-centric: improve a particular LLM. The top half is systems-oriented: treat the LLM as just one component of a broader system that should be improved. Shifting from the LLM-centric to the systems-oriented view opens up a lot of improvement possibilities you would otherwise miss, and those approaches tend to be faster and cheaper as well.

### 04:37 — Two prominent approaches, and how to make each pure RSI
Fischer works through two named examples. The first is Anthropic's recent post *AI That Builds Itself*: take a version of Claude, put it inside Claude Code, and let humans plus Claude Code improve Claude. This is clearly partial RSI — Claude is both the thing being improved and part of the improving system — but humans are in there, so he declines to count it, noting Anthropic does not count them either. The second is the automated AI scientist (similar to auto-research): a graph of nodes that generates a hypothesis, implements it, measures it, writes a paper about it, and files that paper into a knowledge store. This is typically *not* RSI, because it is not targeting a piece of its own system. Both are fixable. For Anthropic, just remove the humans — something they have indicated is where they are headed, and perhaps something they are worried about. For the AI scientist, target the LLM used inside the loop — a simple fix that makes it much more expensive than what most people run today.

### 06:29 — Self-optimizing optimizers: Poetic's construction
Poetic's answer is what Fischer calls *self-optimizing optimizers*. Start with a general-purpose optimizer, defined as one that relies on no specialized signals such as gradients and requires only measurable feedback from the optimization target. This is more general even than black-box optimizers like hill climbing, because the feedback does not have to be quantitative in nature. Point that optimizer at some optimization target, which feeds back to it; the feedback can be standard (accuracy, cost) or unusual (rubric evaluations, reasoning targets). Those two pieces alone are still just standard iterative optimization, not RSI. The move is to apply the general-purpose optimizer framework to the optimizer itself, so the optimizer optimizes the optimizer that is optimizing the target — and *that* is RSI. Only two conditions are needed: the optimizer must be general-purpose, and it must provide feedback about its own performance. Since we began with a general-purpose optimizer and every optimizer can report performance, neither is an obstacle. He is emphatic that this is very different from saying the optimizer is Adam or SGD — that would not work.

### 07:54 — The Poetic Meta System
The resulting construction is the Poetic Meta System, which is RSI and is used to optimize everything. Every task the Meta System optimizes helps it optimize itself, which makes it a more powerful optimizer. Because it is general-purpose, it can be pointed at any part of the Meta System as well as at any other measurable task — the public benchmarks shown earlier, customer data, and so on.

### 08:54 — "Benchmarks are dead" and the empirical results
Fischer references a Poetic blog post declaring that benchmarks are dead *for them*. The claim is not that benchmarks are useless, but that in the presence of a properly recursively self-improving system, static benchmarks have fairly limited value, because the system gets state-of-the-art results fully automatically on every benchmark it has been turned on — zero human interventions, and usually quite quickly. He shows a results table; the notable detail is that on half the benchmarks, spanning a wide variety of domains the team had never worked on before, they got SOTA using older and cheaper models than whoever held the previous SOTA — typically Fable 5.

### 10:09 — What's next: customers and the phase transition
With benchmarks de-emphasized, Poetic is now working with early customers across a variety of domains. Fischer closes on the frontier: the next phase transition in AI will come from a system that invents its own improvements, and Poetic is intentionally casting a very wide net for that phase transition by taking the optimization perspective on RSI and using it to optimize everything, including the optimizers themselves. He ends with a hiring pitch.

## Notable Quotes
- "Recursive means that the new improvements at each step are going to drive the next round of improvements. And self is the system really is going to improve itself, not some other target."
- "Common use of RSI is both too permissive and too restrictive."
- "Every task that the Meta System optimizes helps it optimize itself, which makes it become a more powerful optimizer."
- "The next phase transition in AI is going to come from a system that invents its own improvements."

## Concepts Introduced
- [[Recursive Self-Improvement]] — an improvement loop where each step's gains drive the next round *and* the system targets itself, not some external artifact.
- [[General-Purpose Optimizer]] — an optimizer requiring no specialized signal like gradients, only measurable (not necessarily quantitative) feedback from its target.
- [[Self-Optimizing Optimizer]] — Poetic's construction in which a general-purpose optimizer is applied to itself, converting iterative optimization into genuine RSI.
- [[Poetic Meta System]] — the resulting RSI system, pointed at benchmarks, customer data, or any part of itself, with each step costing an inference run rather than a training run.
- [[LLM-Centric vs. Systems-Oriented RSI]] — the split between improving one model's parameters and treating the LLM as one improvable component of a broader system.
- [[Partial RSI]] — a self-improvement loop that still depends on humans in the loop, such as humans plus Claude Code improving Claude.
- [[Automated AI Scientist]] — a hypothesize–implement–measure–write loop that is not RSI unless it is pointed at a component of its own system.
