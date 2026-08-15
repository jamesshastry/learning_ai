---
type: Talk Notes
title: "How Better Evals Can Bring Abundance Through Accelerated Scientific Discovery"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "160"
speaker: Scott Clark
speaker_org: Distributional
session_type: talk
video: https://youtube.com/watch?v=1VO7hdEgSeo
tags: [evals, ai-for-science, bayesian-optimization, hyperparameter-tuning, reward-hacking, scientific-discovery, trust-and-verification]
timestamp: 2026-08-13T00:00:00Z
---

# How Better Evals Can Bring Abundance Through Accelerated Scientific Discovery

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Scott Clark (Distributional)
**Video:** [YouTube](https://youtube.com/watch?v=1VO7hdEgSeo)

## TL;DR
Scott Clark frames abundance not as automating away white-collar work but as accelerating scientific discovery — new materials, cheaper energy, better medicine — and argues that the bottleneck is now evaluation rather than optimization. He traces twenty years of his own career through the same recurring problem: from "grad student descent" tuning hyperparameters late at night, to Bayesian optimization in his PhD, to SigOpt, which tuned systems at Netflix, Amex, OpenAI's early RL work, hedge funds managing roughly a trillion dollars, and later Intel chip design and MLPerf. The lesson from that arc is that a black box optimizer's greatest strength and greatest weakness are identical: it will optimize any eval you hand it, including a degenerate one — 99% accuracy on a fraud system by declaring nothing fraudulent. He recounts two failed attempts at the trust side of the problem at Distributional (heavy statistical testing, then behavioral analytics) before landing on his current work: bespoke evals that encode physics, the scientific research process, and hypothesis validation, so the what-if flywheel spins fast enough to turn six months of grad-school work into six hours.

## Key Takeaways
- Abundance through AI means better scientific discoveries leading to new materials, more efficient energy, better medicine, and more efficient travel — "living in a sci-fi future" — not eliminating white-collar jobs.
- Clark believes that for the first time we can meaningfully accelerate scientific discovery with AI, with the last few months unlocking substantial capability.
- Across protein folding, quantum mechanics simulation, and metagenome assembly, every project ended at the same wall: a great system that then needed tuning in a high-dimensional knob space, jokingly called "grad student descent."
- Bayesian optimization became the core of his PhD thesis and then of SigOpt, founded in 2014 to solve the parameter tuning problem.
- SigOpt's seven-year track record spanned Netflix recommender systems, Amex fraud systems, OpenAI's early RL systems when it was still a non-profit lab, roughly a trillion dollars at hedge funds, several hundred academics tuning papers, and after the 2020 Intel acquisition, chip design and MLPerf bench-maxing.
- The core failure of black box optimization is symmetrical: it will optimize any eval you give it, and it will blindly optimize any eval you give it — customers repeatedly reported one number going up while another went down.
- The degenerate-eval example: with 1% fraud rate, a system that labels nothing as fraud scores 99% accuracy.
- Autonomy alone is insufficient — we are far from telling a system "solve stable fusion containment" or "solve cancer," and even if a model returned an answer, there would be no basis to trust it.
- Two Distributional approaches failed first: heavy statistical testing (nobody likes tests, customers lacked the data, teams were YOLOing models into production) and behavioral analytics for surfacing "the eval you should have written" (a good idea, but a feature rather than a product).
- The current bet is bespoke evals that know physics, the scientific research process, and hypothesis validation, being built in the open with a private beta now and an open-source release planned at NeurIPS.

## Detailed Notes

### 00:02 — Defining abundance
Speaking in the penultimate slot on a Sunday afternoon, Clark introduces himself as co-founder and CEO of Distributional and the person building Talaris Scientific, then spends his opening defining the word "abundance." For him it means better scientific discoveries that yield new materials and more efficient energy, which in turn yield better medicine and more efficient travel — essentially living in a sci-fi future. He draws a sharp line against the other framing: this is not about getting rid of white-collar jobs and putting people out of work, it is about improving quality of life. His claim is that for the first time we can meaningfully accelerate scientific discovery with AI, with the last few months in particular unlocking real capability.

### 01:08 — Twenty years of the same problem, and grad student descent
The problem has been his passion for twenty years, with varying degrees of success. From undergrad through his PhD, every problem he solved and every group he worked with — protein folding, quantum mechanics simulation, metagenome assembly — ended identically. The team would build something great, then need to tune it: lots of knobs and levers, hyperparameters, whatever you call them. Nudging the graphs and benchmarks slightly better produced a better paper. The joke term was "grad student descent," because it fell to grad students to sit up late tuning knobs in a high-dimensional space in pursuit of that marginally better paper. Smarter techniques existed — simulated annealing, genetic algorithms, local methods — but Clark fell in love with Bayesian optimization, which became core to his thesis.

### 02:10 — SigOpt: optimization at scale
Bayesian optimization also became the center of his first AI startup, SigOpt, founded in 2014 with the goal of solving the parameter tuning problem. Over seven years the company worked with Netflix on recommender systems, Amex on fraud systems, and OpenAI in its early days as a non-profit lab tuning its early RL systems, plus around a trillion dollars in hedge fund capital and several hundred academics using the free program to tune papers in areas from materials design to drug discovery. After Intel acquired the company in 2020, it was applied to everything from chip design to bench-maxing MLPerf, which was the benchmark everyone was overfitting to at the time. The mission was optimization at scale for problems that really mattered — and it worked well, except when it didn't.

### 03:04 — The symmetry problem with black box optimizers
The failure mode was that the optimizer fit exactly what it was told to do. It always optimized what customers gave it, and customers routinely came back saying the target number went up but some other number went down. Clark states the symmetry directly: the very best thing about a black box optimizer is that it will optimize any eval you give it, and the very worst thing is that it will blindly optimize any eval you give it. His illustration is a fraud detection system on a population with a 1% fraud rate — declare nothing fraudulent and you have 99% accuracy immediately. The optimizer is not wrong; the eval is.

### 03:46 — Trust as the other half of the coin
He adds a second limitation: we remain a long way from setting these systems up to be fully autonomous. He is skeptical of simply issuing goals like "solve stable fusion containment" or "solve cancer." And even if a model did return something, the harder question is how we could trust it. Optimization and trust are two sides of one coin — you need to optimize these systems and you need to trust them — and it was the trust side that motivated Distributional.

### 04:07 — Two failed approaches at Distributional
His first instinct was to attack trust in the most mathematically complex way possible: big statistical tests, solving chaos and non-stationarity. He calls this a terrible idea, for three practical reasons — nobody likes tests, customers didn't have the data, and everybody was YOLOing models into production anyway. So he pivoted, as one does when failing, to analytics: catch the evals sneaking through your system by finding patterns in behavior, so the tool can point at the unknown unknown and say "this is the eval you should have written." That also failed, and his diagnosis is precise — it is a really good idea, but it is more of a feature, let alone a product, let alone a startup.

### 04:54 — Bespoke evals for science, and the what-if flywheel
His current work applies everything from the last twenty years to the scientific problem directly: focusing on what actually matters by building bespoke evals that know physics, know the scientific research process, and know how to do hypothesis validation. The purpose is to spin the flywheel of a "what-if machine" faster and faster, doing in six hours what took him six months in grad school. The work is being built in the open, with an open-source release planned at NeurIPS and a private beta running now; he invites anyone building in computational science to follow along and talk.

## Notable Quotes
- "The very best thing about a black box optimizer is it will optimize any eval you give it. And the very worst thing about a black box optimizer is it will blindly optimize any eval you give it."
- "We jokingly called this grad student descent because it was often the role of the grad students to sit up late at night kind of tuning knobs in a high-dimensional space trying to get that slightly better paper."
- "You could make a really accurate fraud detection system if only 1% of your transactions are fraud by saying, 'Nothing's fraud.' 99% accuracy right there."
- "You need to optimize these systems and you need to trust them."

## Concepts Introduced
- [[Abundance Through AI]] — accelerating scientific discovery into materials, energy, medicine, and travel gains rather than automating away jobs.
- [[Grad Student Descent]] — the manual, late-night hyperparameter tuning that precedes most published benchmark improvements.
- [[Black Box Optimization]] — eval-driven optimization that faithfully maximizes whatever objective it is handed, degenerate or not.
- [[Bespoke Scientific Evals]] — evals encoding physics, research process, and hypothesis validation rather than generic metrics.
- [[What-If Machine Flywheel]] — the loop of hypothesis generation and validation that better evals let you spin far faster.
