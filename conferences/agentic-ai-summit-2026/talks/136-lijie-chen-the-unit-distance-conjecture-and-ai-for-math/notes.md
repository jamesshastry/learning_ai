---
type: Talk Notes
title: "The Unit Distance Conjecture and AI for Math"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "136"
speaker: Lijie Chen
speaker_org: OpenAI
session_type: talk
video: https://youtube.com/watch?v=APMWvZHDCgI
tags: [ai-for-math, unit-distance-conjecture, discrete-geometry, test-time-compute, reasoning-models, benchmark-saturation, metr]
timestamp: 2026-08-13T00:00:00Z
---

# The Unit Distance Conjecture and AI for Math

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Lijie Chen (OpenAI)
**Video:** [YouTube](https://youtube.com/watch?v=APMWvZHDCgI)

## TL;DR
Chen recounts the disproof of Erdős's unit distance conjecture — posed in 1946 and a central question in discrete geometry — by a *general* reasoning model that was not trained specifically for mathematics, discovered incidentally during a side evaluation on very hard problems chosen because standard math benchmarks are saturated. Where Erdős's original construction was an m×m grid with carefully chosen scaling, the model's construction is a grid over the rationals working in the field L(i), with L a carefully engineered high-degree real number field; its train of thought even noted that the enormous degree and height of the algebraic valuation could be a *good* thing. Success probability rose steadily with test-time compute, and the model visibly introspected, recognized dead ends and mistakes, and self-corrected. Chen sizes the result at roughly six hours of top human time — *conditional on* a human already being both a very good algebraic number theorist and a very good discrete geometer, expertise that would otherwise take about two years to acquire; the AI's edge is broad cross-field familiarity, letting it connect distant areas. He situates this on METR's doubling-every-six-months curve (AIME ≈20 min two years ago, IMO ≈90 min a year ago, now a longstanding open problem), and argues that just as calculators and coding models made humans do *more*, mathematicians will be empowered to iterate faster on which deep questions to ask.

## Key Takeaways
- The unit distance problem asks whether every set of n distinct points in the Euclidean plane contains at most roughly linearly many pairs at distance one; posed by Paul Erdős in 1946, it is one of the central questions in discrete geometry.
- Announced a bit over two months before the talk: a model disproved the conjecture by exhibiting a construction with more than a linear number of unit-distance pairs.
- The result came from a *general* reasoning model — essentially a version of ChatGPT — not trained specifically for math, with access to the web and a terminal, run from a single prompt with no scaffolding beyond its own tool use.
- It surfaced during a **side evaluation**: benchmarking models on math has become hard because most benchmarks are saturated, so genuinely hard open problems are used to probe ability.
- Erdős's original construction was an m×m grid with a carefully chosen scaling. The new construction is a grid over the rationals in the field L(i), where L is a carefully engineered high-degree real number field.
- The model's chain of thought contained the key intuition explicitly: the degree and height of the algebraic valuation can be enormous, but that can actually be a good thing.
- Success probability correlates cleanly with test-time compute — thinking longer materially raises the chance of a correct solution — and the model introspects, notices it is not making progress or has erred, self-corrects, and continues.
- METR's plot (human task-length completable reliably by an agent, versus year) shows a doubling roughly every six months, though it is mostly coding tasks. Math tracks a similar trajectory: AIME (~20 min of a very good high-school student) two years ago, IMO (~90 min for top high-school students) a year ago, and now a longstanding open problem in discrete geometry.
- Chen's estimate: roughly **six hours of top human time**, assuming the human already knows all of mathematics. The disproof is not deep; the challenge is mastering two distinct areas. Someone strong in both algebraic number theory and discrete geometry would need only a day or two — but learning an unfamiliar area takes about two years.
- Progress on unit distance reflects a *multiplied* effect of two trends: thinking longer and better domain knowledge.
- Still unclear whether AI is at the level of results requiring years of a mathematician pushing deeply on a single topic.
- Since the release, GPT-5.6 has produced many public math results, and ten more results across mathematics and computer science were announced the day before the talk.
- Human input remains essential: the most important human contribution to this solution was Erdős posing a beautiful question with a simple statement and a deep solution. The AI found a solution, humans understood it, and at least five or six follow-up works by different groups appeared after the release.

## Detailed Notes

### 00:02 — Framing: yesterday's news
Chen notes the slides were made a couple of weeks earlier and that ten more new proofs on major open problems in mathematics have since been released — but the unit distance discovery is still worth revisiting.

### 00:26 — The unit distance problem
The problem is simple to state: does every set of n distinct points in two-dimensional Euclidean space contain at most roughly linearly many pairs that are distance one apart? Picture placing n points on a plane and asking how many pairs can be at distance one. Paul Erdős proposed it in 1946, and it is one of the central questions in discrete geometry.

### 01:01 — The disproof
A little over two months before the talk, they announced that a model had disproved the conjecture, exhibiting a construction with more than a linear number of unit-distance pairs.

### 01:23 — How the discovery happened
The result came from a general reasoning model, not trained specifically for math — essentially a version of ChatGPT. It emerged during a side evaluation of the model on very hard math problems, undertaken because benchmarking models on math is now difficult with most benchmarks saturated, forcing the use of genuinely hard problems to probe ability. There was no special harness: the model gets one prompt, keeps thinking, uses tools, and arrives at an answer. It had access to the web and a terminal, so it could search for what had been done before.

### 02:13 — Erdős's construction versus the new one
Erdős's original construction is just an m×m grid with a carefully chosen scaling: put many points on the plane in a grid and scale so that many pairs are at distance one. The new construction is more complicated — a grid over the rational numbers, working in a new field L(i), where L is a carefully engineered high-degree real number field. Chen does not go into detail, but highlights that the model spelled out its intuition in the train of thought: the degree and height of the algebraic valuation can be enormous, but that can actually be a good thing. The model then carefully chose the number field so the construction works.

### 03:28 — Test-time compute and self-correction
After the solution was found, they studied how the model's success probability correlated with the test-time compute spent on the problem: more test-time compute yields a steadily higher success rate. Thinking longer definitely makes a correct solution more likely. Looking at the traces, the model introspects — realizing it is making no progress in some direction, or that it has made a mistake — then self-corrects and keeps going.

### 04:12 — Measuring AI progress with the METR curve
Chen turns to how best to measure AI progress, citing METR's plot: the x-axis is years, the y-axis is the amount of human time a task takes, and the curve tracks the human task length an agent can reliably complete. That length is doubling roughly every six months — though the METR graph is mostly in the coding domain.

### 05:22 — The math trajectory
Applying the same lens to math: almost two years ago models could solve AIME problems, perhaps 20 minutes of human time for a very good high-school student, and not very hard. A year later, AI could solve IMO problems, far harder — maybe 90 minutes for top high-school students. Another year on, AI can solve a longstanding open problem in discrete geometry. How many human hours is that?

### 06:28 — Sizing the result: six hours, conditional on expertise
Chen places it at roughly six hours of top human time, *assuming* that human already knows all of mathematics. His reasoning: the disproof is not deep in the sense of requiring hard machinery — it requires taking ideas from a very distinct field and applying them back to discrete geometry. You would have to be both a very good algebraic number theorist and a very good discrete geometer; if you are strong in both, pushing to the conclusion probably takes only a day or two. The real challenge is mastering two distinct areas, and there AI has a unique advantage: broad familiarity across all mathematical fields and decent competence in many subfields. Finding this kind of example does not require extreme human time given the right expertise — but if the human must first learn the area, that is about two years. AI can therefore shorten the search and do certain kinds of mathematics better than humans, because it knows a great deal of domain knowledge and can think longer. Progress on unit distance reflects the multiplied effect of both trends: thinking longer and better domain knowledge.

### 08:27 — What is still out of reach, and what came next
Other mathematical results require years of work from a mathematician pushing deeply on a single topic, and it is unclear whether AI is at that point yet. After unit distance came GPT-5.6, which is very good at mathematical reasoning, with many public results already attributed to it; in the past two weeks, and again the previous day, ten more results across mathematics and computer science in different areas were announced.

### 09:21 — Consequences: connecting distant fields
Chen's view of the consequences: AI is especially good at connecting distant fields of research, exactly as it did here. Mathematicians will be empowered to use ideas from fields less familiar to them, because AI can find the relevant ideas and explain them well. But mathematics is never just problem solving — the most important human input to this solution was Erdős, who posed a beautiful question with a simple statement and a deep solution. The AI found a solution and humans understood it; after the release, at least five or six follow-ups appeared from different groups around the world. AI will make it much easier to iterate on which deep question to ask, because counterexamples become easy to find.

### 10:31 — The calculator analogy
Finally, precise calculation used to be a large part of mathematics; calculators and then computers freed people to do more. Similarly, with coding models like Codex and Claude Code, programmers actually spend *more* time coding, because there is much more they can do once empowered. Mathematicians will likewise be empowered to do more math — freed from tedious calculation to focus on high-level ideas, or simply to enjoy the process.

## Notable Quotes
- "The degree and height of the algebraic valuation can be enormous but that's actually can be a good thing."
- "Thinking longer definitely makes it more likely to find a correct solution."
- "The challenge is really to master two distinct area. So in that sense AI has this very unique advantage here."
- "Mathematics is never about just problem solving — the most important human input to the OpenAI solution to unit distance is actually Paul Erdős who really posed this beautiful question with a simple statement and a very deep solution."

## Concepts Introduced
- [[Unit Distance Conjecture]] — Erdős's 1946 question of whether n points in the plane admit at most roughly linearly many pairs at distance one; disproved by a construction with superlinearly many pairs.
- [[High-Degree Real Number Field Construction]] — the disproof's construction: a grid over the rationals in L(i), where L is an engineered high-degree real number field.
- [[Test-Time Compute Scaling]] — the observed monotone correlation between compute spent thinking and probability of finding a correct solution.
- [[Benchmark Saturation]] — the exhaustion of standard math benchmarks, forcing evaluation on genuinely open problems.
- [[METR Task-Length Doubling]] — the empirical curve showing the human task duration an agent can reliably complete doubles roughly every six months.
- [[Cross-Field Transfer Advantage]] — AI's edge from broad, decent competence across many subfields, enabling connections that would cost a human years of study.
