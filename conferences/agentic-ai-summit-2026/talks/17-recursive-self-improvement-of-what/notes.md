---
type: Talk Notes
title: "Recursive Self Improvement... of What?"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "17"
speaker: Oriol Vinyals
speaker_org: Google DeepMind
track: plenary
session_type: talk
video: https://youtube.com/watch?v=IO9N8O1HJ4k
tags: [recursive-self-improvement, agents, reinforcement-learning, evaluation, ideation, benchmarks, ai-research-automation, agent-harness]
timestamp: 2026-08-13T00:00:00Z
---

# Recursive Self Improvement... of What?

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Oriol Vinyals (Google DeepMind)
**Video:** [YouTube](https://youtube.com/watch?v=IO9N8O1HJ4k)

## TL;DR
Vinyals reframes recursive self-improvement (RSI) as a small delta on the agent picture the field already has: the classic RL loop of agent/environment/observations/actions has collapsed into a single object where the environment (a machine with network access) contains the agent harness, whose "brain" is an LLM — so letting the system rewrite its own harness code or model weights is simply making that object part of the action space. He decomposes the research loop an RSI system would have to close into four stages — ideation, implementation, experimentation, evaluation — and argues that essentially all current progress and enthusiasm sits in the middle two, because coding agents are strong there. The two outer stages are the bottleneck: evaluation is either cheap-but-indirect (hill-climbing SWE-bench-style capability benchmarks and held-out perplexity) or direct-but-expensive (RSI benchmarks like post-training bench that require actually running an agent for hours to improve a metric), and ideation is barely studied at all — humans themselves are bad at it, as shown by transformers taking years to go mainstream and distillation being rejected on submission. His conclusion is deliberately deflationary: RSI will likely give 10x or more speedup in engineering and science, but it may arrive slower than expected, and physical limits plus human performance already sitting near an asymptote in some domains mean "better doesn't mean better necessarily."

## Key Takeaways
- The profound change from the classic RL diagram is that **the environment now sits inside the agent** — the environment is the machine (with internet/cloud VM access) hosting an agent harness whose brain is an LLM, making agent and environment impossible to disentangle.
- **Self-improvement** in his practical definition = low user interactivity (a spec up front), long autonomous runs of hours-to-days, and a fitness function or improvement target to optimize.
- **Recursive** self-improvement adds only one thing: the harness code and the model weights are themselves objects in the environment, so the action space includes rewriting the harness (compaction, tool inventory) or the weights (fine-tuning, retraining from scratch).
- Vinyals claims we have seen **many self-improvement examples but no very impactful actual RSI examples yet** — though it's coming, with deep consequences for how frontier labs do their own research.
- The RSI loop mirrors the human research loop in four stages: **ideation → implementation → experimentation → evaluation**, then loop instead of writing a paper.
- Current effort is concentrated in the **middle two boxes** (implementation and experimentation) because coding agents are strong there and experimentation is the most user-interactive; ideation and evaluation lag badly.
- Three evaluation regimes, in increasing directness: (1) hill-climb capability proxies — SWE-bench-style benchmarks, held-out pre-training perplexity — cheap and well-defined but an indirect measure, prone to overfitting and cheating; (2) evaluate RSI itself (e.g. post-training bench), which measures what we care about but is expensive and somewhat out-of-distribution relative to "automate my whole frontier lab"; (3) also evaluate **how** the improvement was achieved — creativity, no cheating — scored by fuzzier reward models.
- Evaluating ideation would mean automating what conference reviewers do: research taste, novelty, efficiency, elegance, will-it-stand-the-test-of-time. Humans do this badly — transformers took years to become mainstream and **distillation was rejected** from the conference it was submitted to.
- Caveats to fast takeoff: goal-setting and misalignment risk, resource reallocation and changes in how labs are run, hard physical constraints (chip speed, speed of light for on-chip data movement), and human performance possibly already near an asymptote — AlphaGo's distance from perfect Go is unclear, and models are already "too good" at writing.

## Detailed Notes

### 00:02 — From the RL loop to agents-with-environments-inside
Vinyals opens at his Berkeley alma mater, noting that although the summit is about agents, his recent focus has been recursive self-improvement. DeepMind has worked on agents for over a decade under a reinforcement-learning definition: agent, environment, observations and actions exchanged, agent powered by a neural net, with observations and actions fixed and the environment being video games. He defends that choice against the period criticism that "games are not real world" — hindsight shows the technology was impactful, and games had the useful property of being sandboxed even more cleanly than today's sandboxes. Algorithms and agent capabilities were tested on Go, StarCraft and other games until the team ran out of sufficiently complex games to tackle.

### 02:07 — The modern reshuffle: environment inside the agent, plus a user
The pre-LLM-era agent graph was simple; the modern one is a reshuffle. The most profound change is that the environment is hard to disentangle from the agent, so Vinyals draws the environment *inside* the agent: the environment is a machine, possibly with network and internet access, in which an agent harness runs with a large language model as its brain — not that different from the old picture where the brain was a net trained for a specific game or domain, except the interaction is now too critical to separate out. Second, there is now a user interacting with the agent — coding, or asking hard questions that take a while to run — and the environment is often shared with that user (their own machine, or virtual machines spawned in the cloud).

### 03:21 — A practical definition of SI and RSI
Through this lens, self-improvement is a nuance on what agents already do: the user is much less interactive, the system runs mostly by itself after a specification, processes run for hours or days rather than turn-by-turn, and critically there is a fitness function or improvement target — he cites the Tetris target used in an earlier morning talk. Recursivity is then almost a detail: the agent harness itself, the code that runs the agent, and the brains behind its actions (the LLM or set of LLMs) can also be modified, since they are trivially part of the environment — the harness code, and the model as an object you can upload to the server serving tokens. He distinguishes self-improvement in **harness space** (compaction, what tools are available, the plumbing agents need) from self-improvement in **model-weight space** (fine-tuning or rewriting weights from scratch); the recursive action space is anything that modifies that object. His assessment: many self-improvement examples exist, very impactful genuine RSI examples do not yet, but it is coming and has deep consequences for how frontier labs research their own harnesses and LLMs.

### 06:04 — The four-stage research loop
To unpack how an agent-with-a-brain would actually do RSI, Vinyals puts on his researcher hat: a fully capable RSI system would run roughly the process researchers have been playing as a game for years to publish papers and get techniques adopted. He decomposes it four ways. **Ideation**: take all previous work and knowledge of the field and select which ideas are fundamentally worth pursuing — an important reasoning step. **Implementation**: build the selected idea, simple or complex. **Experimentation**: run the code, hit bugs, either persist or give up and return to another idea. **Evaluation**: judge what happened and whether the hypothesis formed at ideation was verified — then, instead of writing a paper, loop. His key observation is that current effort concentrates on the middle two boxes: coding agents make implementation strong, and experimentation (running, compiling, debugging) has also progressed a lot, partly because it is the most user-interactive and therefore closer to self-improvement than to RSI. The outer two boxes have seen much less progress.

### 08:36 — Evaluation, regime one: hill-climb capability proxies
Vinyals insists on evaluation because as a community, evaluation and data have never been highlighted as much as they should have been — a paper proposing a new dataset was often regarded as "an application" and not worthy of publication at a major conference years ago. The obvious way to measure progress is to pick capabilities believed important, pick benchmarks (SWE-bench-family benchmarks, or perplexity on held-out pre-training data, which is what most people optimize today), and hill-climb, hoping RSI emerges. Pros: this is exactly how LLMs have been trained for years, evaluation is reasonably cheap and well defined. Cons: it is a very indirect measurement of a system that might truly develop RSI, it has all the usual overfitting and cheating problems, and current evals focus mostly on the two middle boxes anyway.

### 10:15 — Evaluation, regimes two and three: measure RSI directly, and measure *how*
A better approach is to evaluate literally the capability we want to improve. Benchmarks are appearing as the topic gains traction — he names post-training bench and notes a colleague told him of another, expecting more over the coming weeks and months. The advantage is measuring what we care about: set the evaluation so the inner loop is itself "improve some other metric over a few tries, and we score how much improvement you got" — a bit meta, but more powerful. Cons: it is expensive today, since you must literally run an agent for a while to improve a metric; the inner loop is still improving something like Tetris rather than the production target ("automate my whole frontier lab, create the best model in the world"); and these evaluations are somewhat out of distribution as they stand. The third regime tweaks the second: don't only score how much better the agent got at Tetris in three hours of compute, but *how* the improvement was achieved — no cheating, evidence of creativity and other aspects of intelligence — graded by powerful reward models that are fuzzier but capture capabilities we still expect the model to exhibit.

### 12:17 — Ideation is the underexplored stage, and humans are bad at it too
As a concrete case, Vinyals takes ideation, which he considers a fairly underexplored area in LLM training generally. How do you evaluate an idea? A conference reviewer looks for research taste, novelty, efficiency, elegance, and whether the technique will stand the test of time. One could imagine evaluating an RSI agent's ideation behaviour against a few of those criteria, writing rules and partially automating it, but it is very hard today and very understudied — it will take time to advance these capabilities and the automatic reasoning needed to then optimize on top with reinforcement learning. He argues humans are not that good at this either despite expensive machinery — conferences, review processes: transformers took many years to become mainstream, and distillation, now increasingly famous, was rejected from the conference it was submitted to and needed years plus a somewhat random process to reemerge as useful. Everyone in the audience, he suggests, has their own rejected-great-idea story. He then returns to games to illustrate specification gaming: famous cases of agents exploiting games in unexpected ways, something the field has seen coming for many years.

### 13:58 — Wrap-up: 10x speedup, but slower and more bounded than expected
Closing, Vinyals calls it an incredible time to be alive and says RSI will likely increase the speed of progress on certain engineering and science tasks by 10x or more. But he urges care about how goals are set, about misalignment, about resource reallocation, and about how the running of labs might change. He also argues it may not come as fast as expected, because evaluation is very hard and ideation is very hard — the two components he spent the talk on. Beyond that, some processes are limited by physical constraints: chips cannot run faster than designed, and the speed of light bounds data transmission around a chip. Finally, human-obtained performance may already be close to an asymptote in some domains, so adding RSI may not produce a drastic improvement — it is unclear how good AlphaGo is relative to perfect Go, and models already write so well that you sometimes have to make the output look worse. In some domains, better does not necessarily mean better. He ends by teeing up the panel.

## Notable Quotes
- "I think the one that's most profound is that the environment is hard to disentangle from the agent."
- "I don't think we've seen very impactful actual recursive self-improvement examples yet."
- "distillation which is getting more famous now was actually rejected from the conference we submitted at and it took many years and some sort of random process for it to reemerge as hey this might be actually useful"
- "sometimes it's kind of annoying how well these models write and you have to make it look a little bit worse."

## Concepts Introduced
- [[Recursive Self-Improvement]] — self-improvement where the agent harness code and model weights are themselves in the action space, so the system can modify what runs it.
- [[Self-Improvement]] — a low-interactivity agent regime: one specification up front, hours-to-days of autonomous running, and a fitness function to optimize.
- [[Agent Harness]] — the code and scaffolding (context compaction, tool inventory) wrapping an LLM brain inside its environment; a distinct target for self-modification from the weights.
- [[Research Loop (Ideation-Implementation-Experimentation-Evaluation)]] — the four-stage cycle an RSI system must close, mirroring how researchers publish papers.
- [[RSI Benchmarks]] — evaluations that directly measure self-improvement capability (e.g. post-training bench) by running an agent to improve an inner-loop metric, rather than proxying it with capability benchmarks.
- [[Process-Aware Evaluation]] — scoring not just how much an agent improved a metric but how it did so — creativity versus cheating — using fuzzier reward models.
- [[Ideation Evaluation]] — judging ideas on research taste, novelty, efficiency, elegance and durability; understudied, and something humans do poorly via peer review.
