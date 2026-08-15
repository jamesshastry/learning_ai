---
type: Talk Notes
title: "Scaling RL for Coding Agents: Lessons from Training SWE-1.7"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "88"
speaker: Silas Alberti
speaker_org: Cognition
session_type: talk
video: https://youtube.com/watch?v=z--bPNOvoi0
tags: [reinforcement-learning, coding-agents, multi-turn-rl, asynchronous-rl, entropy-collapse, training-stability, parallel-tool-calls, distributed-training]
timestamp: 2026-08-13T00:00:00Z
---

# Scaling RL for Coding Agents: Lessons from Training SWE-1.7

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Silas Alberti (Cognition)
**Video:** [YouTube](https://youtube.com/watch?v=z--bPNOvoi0)

## TL;DR
Silas Alberti, founding team member and head of research at Cognition (Devin, Windsurf), walks through a year of increasingly ambitious RL training runs — Kevin-32B (CUDA kernel generation), SWE-grep (code search), and the SWE-1.6 / SWE-1.7 frontier coding models — and the engineering lessons each one forced. The through-line is that scaling agentic RL is mostly a *stability* problem: every algorithmic improvement that pushes the collapse point further out (200 steps → 300 steps → beyond) simultaneously buys tolerance for higher rollout staleness, which in turn unlocks asynchronous RL and full inference-cluster utilization. That chain is what let Cognition run a single SWE-1.7 training run across four countries and three continents, with a US training cluster and rollout clusters scattered worldwide, because only sparse weight updates and token batches cross the wire. On the algorithm side, the binding constraint at the frontier was entropy collapse; a retuned recipe flattened the entropy decline to near-imperceptible and let performance keep climbing past where RL was supposedly plateauing. The closing philosophy: progress comes not from fancy ideas but from executing simple things with care.

## Key Takeaways
- Cognition's research program started with roughly 32 H200 GPUs and a few interns; the deliberate strategy was to pick a narrow, verifiable problem rather than attempt frontier scale immediately.
- **Kevin-32B** trained a Qwen-32B base with GRPO on KernelBench (write a CUDA kernel that speeds up a given PyTorch function) and reached state-of-the-art on that benchmark, beating o3 at the time. Multi-turn agentic training clearly outperformed single-turn — notable because multi-turn RL was still novel a year earlier.
- The team's homegrown instability signal was the "not okay ratio": the model habitually began chains of thought with "okay," and as runs destabilized the openings got more frantic ("okay, holy crap I need to get this code optimized"). Tracking that ratio was an early warning of eventual divergence.
- **SWE-grep** targeted the file-finding subproblem in coding agents, with F1 against a ground-truth file list as a clean verifiable reward and a custom "code search eval." It hit state-of-the-art in the Sonnet 4.5 era and shipped into Windsurf; SWE-grep-mini ran on Cerebras at ~3,000 tokens/second.
- RL taught SWE-grep aggressive **parallel tool calling** — up to eight tool calls per turn versus the one-to-three typical of contemporaneous models — because the reward optimized end-to-end latency; parallel calls per turn rose alongside reward over the run.
- On SWE-1.6, an internal eval of verifiable software engineering tasks improved from **52% to 68%** during a single RL run, and average thinking length roughly doubled from ~4,000 tokens as the model learned to think longer. SWE-1.6 matched Claude Opus 4.5 on SWE-Bench Pro at release.
- Training collapses were routine: after a collapse around step 200 the team would root-cause the issue, restart, watch the run retrace nearly the identical trajectory, and then sail past the old collapse point — each algorithmic fix extending the usable training horizon.
- **Asynchronous RL** separates trainer from rollouts via a data buffer; the cost is *staleness* (how many steps the inference policy lags the training policy). Better stability tolerates more staleness, and more tolerable staleness means full utilization of the inference engines.
- **SWE-1.7** is built on a ~1-trillion-parameter Chimera 2.7 base and sits high on the 2D cost-vs-performance frontier for its size class (compared against Composer 2.5, also Chimera-based, and GLM 5.2), competing with much larger and more expensive models.
- Entropy collapse was the binding constraint at this scale; a retuned recipe (details in Cognition's technical report) produced an almost imperceptible entropy decline instead of a collapse, refuting the "RL has plateaued, it's all pre-training now" chatter.

## Detailed Notes

### 00:03 — Framing: four training runs, one scaling journey
Alberti opens the summit's first session by introducing himself as founding team member and research lead at Cognition, known for Devin ("the world's first AI software engineer") and Windsurf, acquired about a year prior. The talk is structured as four increasingly ambitious training runs, with attention to how problems were selected given the compute and team available at each stage, plus the recurring technical challenges: multi-turn training, parallel tool calls, asynchronous RL, and entropy collapse.

### 01:00 — Kevin-32B: a targeted bet on KernelBench
The research team's humble beginnings were a few interns and about 32 H200 GPUs. The question was what could be genuinely interesting at that scale, and the answer was to pick one very targeted problem and prove RL could move it. KernelBench had just been released — given a PyTorch function, write a CUDA kernel that speeds it up — which offered a crisp verifiable signal. The team implemented GRPO and it worked, training a state-of-the-art model on the benchmark from a Qwen-32B base, ahead of o3 which held SOTA at the time. A key exploratory finding: multi-turn agentic training outperformed single-turn, at a moment when multi-turn agentic RL was still fairly novel.

### 02:26 — The "not okay ratio" as an instability indicator
The project's memorable anecdote concerns training stability. The base model had a quirk of always opening its chain of thought with the word "okay." As training progressed, those openings grew increasingly frantic — from "okay, I mean you just need to optimize this 3D tensor matrix multiplication" early on to "okay, holy crap I need to get this code optimized" later. The fraction of chains *not* starting with a plain "okay" became a usable proxy for instability and an early indicator that the run would eventually diverge. Alberti offers it as an illustration of how strangely models can go wild during training.

### 03:34 — SWE-grep: verifiable rewards for code search
The next step up in ambition was a real agent usable in products. Finding the right files is a major cost center in coding agents, so the team tried to isolate that subproblem and make it cheaper and faster. The setup: given a question about a codebase (e.g. "how does VS Code efficiently implement file watching?"), return the list of relevant files. The reward is clean and verifiable — F1 score against the ground-truth file list. The team RL-trained an agent on this task, built its own "code search eval," and reached state-of-the-art on it during the Sonnet 4.5 era. Running on Cerebras hardware, SWE-grep-mini hit roughly 3,000 tokens per second, which Alberti calls "pretty magic" to watch. The model shipped into Windsurf.

### 04:52 — Parallel tool calling emerges from latency-oriented reward
The scientific highlight of SWE-grep was parallel tool calling. The base model, like most models of the time, issued tool calls sequentially; Anthropic's Sonnet had just started doing one to three calls at once. Because Cognition explicitly wanted to minimize end-to-end task latency — meaning do as much as possible in parallel — SWE-grep learned to fire as many as eight tool calls per turn. The training curves show reward rising in lockstep with the number of parallel tool calls per turn.

### 05:43 — SWE-1.6: frontier end-to-end coding models
With SWE-grep done, the team moved to full frontier coding models for end-to-end tasks. Several shipped (SWE-1, SWE-1.5, SWE-1.6, SWE-1.7); the talk focuses on the two most recent. Evaluation moved to realistic coding benchmarks like SWE-Bench Pro, where SWE-1.6 matched Claude Opus 4.5 at release. Alberti stresses that the same fundamental principles carried over — the main change was more and harder data — and that the solve rate scales massively within a run: an internal eval of verifiable software engineering tasks went from 52% to 68% over a single RL run. The model also learned to think longer on its own, with average thinking tokens roughly doubling from an initial ~4,000.

### 07:04 — Collapses, root causes, and extending the training horizon
Scaling was not a matter of pointing the model at data. Collapses and stability issues were pervasive. The characteristic pattern: tune the algorithm, watch the model collapse around step 200, diagnose the root cause, restart, and observe the new run follow almost exactly the same trajectory up to the old collapse point — and then continue stably past it. Each algorithmic improvement bought more horizon, e.g. 200 steps to 300 steps and further.

### 07:56 — Asynchronous RL and the staleness trade-off
To maximize throughput as rollouts got longer, the team adopted asynchronous RL: separate the trainer from the rollout workers, have rollouts push batches of groups into a data buffer, have the trainer consume the buffer as it fills, and have the trainer push weight updates back to the rollouts after each step. The downside is divergence between the training policy and the inference policy — a batch may come from an inference policy several steps old. Cognition calls that lag *staleness*. The insight that closes the loop: the better your training stability, the more staleness you can tolerate. Early on the team could barely tolerate any; over time they pushed it much higher, and the comparison of two runs shows one tolerating far higher average staleness. The payoff is fully utilizing inference engines and achieving full compute utilization — a better algorithm directly converts into better hardware efficiency.

### 09:46 — SWE-1.7 on the cost-vs-performance frontier
SWE-1.7 is evaluated the modern way: not a 1D bar chart but a 2D cost-versus-performance plot. Its distinguishing feature is performance for its size class. The base model was Chimera 2.7 — about 1 trillion parameters, large but not the multi-trillion scale of some frontier models. Compared against Composer 2.5 (also Chimera-based) and the similarly sized GLM 5.2, SWE-1.7 sits impressively high, competing with much bigger models while being much cheaper.

### 10:33 — Entropy collapse as the binding constraint
Squeezing more out of a smaller model ran into entropy collapse. Amid industry chatter that "RL is hitting a plateau and now it's all about pre-training," Cognition wanted to push further. The juice of RL improvement comes from diversity within a group and discovery of new behaviors, both measurable via entropy. Entropy normally declines through a run until it collapses, at which point the run has hit its ceiling — and the team was stuck there, unable to improve the model further. Continued tuning of the RL recipe (documented in their technical report) produced an almost imperceptible entropy decline — still declining, but on a much flatter slope — which let performance keep climbing.

### 12:04 — Training across three continents
Cognition wanted more compute, but large contiguous training clusters are genuinely hard to obtain on short timelines; you might have to order one a year in advance. Finding small slices of compute here and there proved far easier, and the result was a training run spanning four countries and three continents: Australia, Malaysia, Canada, and the US. This is only possible because of async RL. The layout is one training cluster (in the US) plus many rollout/inference clusters scattered globally; inference clusters send training batches to the training cluster, and the training cluster sends weight updates back. It works over global distances because the transmitted information is sparse — sparse weight updates in one direction, and plain token batches in the other.

### 13:40 — Closing philosophy
Alberti wraps with the team's guiding belief: progress does not require complex things and fancy ideas. Most research progress is executing the simple things with care.

## Notable Quotes
- "The model in its chain of thoughts would always start with the word okay... and over time as the training progressed became a little bit like crazier and more desperate in its thinking."
- "The better you can improve the training stability of your algorithm, the more staleness you can tolerate."
- "The whole reason why we can do this over the whole globe is because actually the information that needs to be transmitted is pretty sparse."
- "A lot of progress and research is just executing the simple things with care."

## Concepts Introduced
- [[Not Okay Ratio]] — an ad-hoc training-instability metric tracking how often a model's chain of thought deviates from its habitual "okay" opening, used as an early divergence warning.
- [[Multi-Turn Agentic RL]] — reinforcement learning over multi-step agent trajectories rather than single-shot completions; outperformed single-turn training on KernelBench.
- [[Parallel Tool Calling]] — issuing many tool calls within one agent turn to cut end-to-end latency; SWE-grep learned up to eight per turn under a latency-sensitive reward.
- [[Asynchronous RL]] — decoupling trainer and rollout workers through a data buffer with periodic weight updates, enabling globally distributed training.
- [[Staleness]] — the number of steps by which the rollout/inference policy lags the training policy in async RL; tolerable staleness scales with algorithmic stability.
- [[Entropy Collapse]] — the loss of policy diversity over an RL run that caps achievable performance; flattening the entropy decline extends the useful training horizon.
- [[Verifiable Reward]] — a programmatically checkable training signal (kernel speedup, F1 over a ground-truth file list, passing tests) that makes agentic RL tractable.
- [[SWE-1.7]] — Cognition's latest coding model, RL-trained on a ~1T-parameter Chimera 2.7 base and strong on cost-vs-performance for its size class.
