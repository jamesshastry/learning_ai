---
type: Talk Notes
title: "From Training to Evaluation: Open Recipes for Building Agentic AI at Scale"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "154"
speaker: Chenguang Wang
speaker_org: UC Santa Cruz / Scale AI
session_type: talk
video: https://youtube.com/watch?v=j5U7_G8kvkY
tags: [post-training, reinforcement-learning, rubric-based-rewards, agent-benchmarks, swe-agents, computer-use-agents, evaluation, ai-for-science]
timestamp: 2026-08-13T00:00:00Z
---

# From Training to Evaluation: Open Recipes for Building Agentic AI at Scale

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Chenguang Wang (UC Santa Cruz / Scale AI)
**Video:** [YouTube](https://youtube.com/watch?v=j5U7_G8kvkY)

## TL;DR
Chenguang Wang — assistant professor at UC Santa Cruz and research advisor at Scale AI — sketches a flywheel connecting post-training and evaluation for agentic systems. On the training side, the field is moving from RLHF to rubric-based RL: rather than a reward model that ranks better versus worse responses, Scale builds evaluation criteria that convert open-ended, non-verifiable domains (science, personal tasks) into something verifiable, pushing GRPO's performance further and yielding measurable gains on open-ended tasks. A natural extension is *online* rubric evolution — comparing a reference policy to the improving current policy, identifying what the current reward misses, and regenerating rubrics inside the loop, which lands close to the recursive self-improvement line of work. On the evaluation side he surveys Scale's benchmark portfolio: SWE-Atlas, which extends SWE-bench/SWE-bench Pro beyond one-shot patch generation to the messier real engineering loop of writing unit tests and interrogating the repo; a drug-discovery benchmark built with domain experts spanning concept to delivered drug; a tool-interface study finding CLI-versus-MCP largely stops mattering once models are capable enough; and synthetic long-horizon extensions of OSWorld that drop state-of-the-art computer-use performance from above 80% to roughly 30%. The closing argument is the loop itself: post-training insights build better RL environments, and evaluation failure modes build better post-training algorithms.

## Key Takeaways
- The post-training research trend at Scale AI is RLHF → rubric-based RL, derived from providing data services to frontier labs.
- Rubric-based reward converts open-ended non-verifiable domains into quasi-verifiable ones, extending RL beyond coding and math where ground-truth verification already exists.
- The resulting reward model ranks responses against rubric criteria rather than simply discriminating better from worse, which is what lets it scale to real-world scenarios.
- The pipeline starts simple and gradually builds high-quality rubrics for use in the RL phase; it pushes the boundary of GRPO and shows improvements on open-ended tasks.
- Online rubric evolution compares a reference policy against the improving current policy, diagnoses what the current reward misses, and regenerates rubrics mid-training — aligning with recursive self-improvement research.
- SWE-Atlas targets what SWE-bench and SWE-bench Pro miss: real engineering is not one patch from an issue description but writing unit tests and going back and forth interrogating the repo. It is now widely adopted by frontier labs.
- Scale's AI-for-science evaluation includes a drug discovery benchmark built with domain experts covering the full path from concept to delivered drug, with a recent preprint released.
- On the CLI-versus-MCP tool interface debate, the finding is that sufficiently capable recent models learn to use whichever interface is best, so the interface stops mattering given the same backend.
- Computer-use benchmarks are expensive to run, so Scale synthesizes longer-horizon, harder tasks from existing high-quality benchmarks — dropping state-of-the-art Opus performance on OSWorld from above 80% to about 30%.
- The synergy thesis: post-training insights inform better RL environments, and evaluation failure modes inform better post-training algorithms, ideally running as a perpetual loop.

## Detailed Notes

### 00:02 — Speaker and Scale AI context
Wang introduces himself as an assistant professor at UC Santa Cruz who also works closely with Emily (Xue, the preceding speaker) at Scale AI as a research advisor. He briefly frames Scale AI: founded by Alex in 2016, mission to build reliable AI systems for the world's most important decisions, now large with offices in the US and abroad. The talk covers two topics in ten minutes — post-training briefly, then evaluation, with an attempt to connect the two.

### 01:27 — From RLHF to rubric-based RL
The research trend Wang highlights is the shift from RLHF toward rubric-based RL, a practice Scale identified through providing data services to frontier labs. The open challenges are designing an effective reward, using that reward with RL, and improving the reward *during* the RL phase itself. This line of work has produced publications at ICLR and ICML this year, with more submitted. The concrete result: pushing the boundary of GRPO using a rubric-based reward paradigm, along with insights about how to run the data-and-RL flywheel.

### 02:58 — Why rubrics: escaping the verifiable domain
Previously RL training worked in verifiable domains — coding, math — where ground-truth verification exists. What frontier labs actually care about is making RL work where no verifier exists: open-ended domains like science or personal tasks. Scale's paradigm asks for an evaluation criterion and turns that criterion into verification. The reward model that results does not merely distinguish a better response from a worse one; it ranks based on rubrics, which is what allows it to scale to real-world scenarios. Their pipeline starts with something simple and gradually builds high-quality rubrics for use in the RL phase, with measured improvements on open-ended tasks.

### 04:54 — Online rubric evolution
The natural extension addresses a moving target: as training proceeds the policy improves, so the rubric set that was adequate for the reference policy no longer is. The method keeps a reference policy alongside the current policy, works out what the current reward is missing, and generates better or *online* rubrics that are integrated back into the reward model. This yields more robust downstream performance and, Wang notes, aligns closely with recent self-improvement and recursive self-improvement work.

### 05:44 — Evaluation as Scale's main focus
On the evaluation side, Scale's approach is to draw insights from training and from customer conversations, then build worldwide leaderboards that frontier models compete on. Wang highlights a handful of recent projects rather than the full portfolio.

### 06:17 — SWE-Atlas: beyond patch generation
Scale invests heavily in software-engineering agents, seeking reliable benchmarks for their true capability. Existing benchmarks like SWE-bench and SWE-bench Pro reduce the task to: given a text description of a GitHub problem, generate a patch that fixes the bug. Real engineering is messier — an engineer writes unit tests, and often works out the problem by going back and forth through the repo, posing and answering questions to decide the next step. SWE-Atlas is the benchmark Scale released to capture that, and Wang says it is now widely adopted by frontier labs.

### 07:43 — Professional reasoning and drug discovery
The second evaluation focus is professional reasoning and AI for science. He references HLE as the established professional reasoning benchmark where model families continue hill-climbing. Scale's own contribution here is a drug discovery benchmark: a real-world healthcare environment built with domain experts, covering genuine drug discovery tasks from initial concept through to delivering the drug, with a preprint recently released.

### 08:40 — CLI versus MCP: the tool interface debate
Scale also studied tool use, entering the debate over whether CLI or MCP is the better tool interface. The high-level conclusion: once a model is really capable — Wang gestures at recent frontier releases — it learns to use whatever tool interface is best available in a real-world scenario. Given the same backend, the interface does not matter much.

### 09:25 — Scaling computer-use agent benchmarks
Computer-use benchmarks are multimodal and expensive to run, with many verification details to handle. Scale's approach is to take existing high-quality benchmarks and generate longer-horizon, more challenging, more realistic tasks from them synthetically. The demonstration: on OSWorld, where the state-of-the-art Opus release scores well beyond 80%, the generated harder variants bring performance down to around 30% — evidence that real-world-difficulty datasets can be constructed synthetically at high quality.

### 10:26 — The training–evaluation flywheel
Wang's closing technical point is the synergy: draw insights from post-training to build better RL environments, and draw insights from evaluation failure modes to build better post-training algorithms. Ideally the loop runs indefinitely, improving both eval and training results. He notes Scale works with frontier labs, governments, enterprises, and robotics, and closes by advertising the third edition of the Agents in the Wild workshop, accepted at NeurIPS in Sydney, with a submission deadline at the end of the month.

## Notable Quotes
- "In many real-world cases... you want to make this work for domains where there's no verifier."
- "We are trying to say which one is better and it's ranking based from rubrics. So it can scale up to real-world scenarios."
- "Once a model becomes really capable... model will learn to use the best tool interface possible... the interface really doesn't matter."
- "There's a way we can construct real-world data sets synthetically but in a very high-quality way."
- "Draw insights from post-training and try to build better RL environments, and also draw insights from evaluation failure mode and try to build better post-training algorithms."

## Concepts Introduced
- [[Rubric-Based RL]] — Post-training in which reward comes from explicit evaluation criteria rather than pairwise human preference, extending RL to non-verifiable domains.
- [[Online Rubric Evolution]] — Regenerating rubrics mid-training by diagnosing what the current reward misses relative to an improving policy.
- [[Verifiable vs. Open-Ended Domains]] — The distinction between domains like coding and math with ground-truth verification and open-ended domains such as science that lack a verifier.
- [[SWE-Atlas]] — Scale AI's software-engineering agent benchmark capturing the messy real loop of unit tests and repo interrogation rather than one-shot patch generation.
- [[Synthetic Long-Horizon Benchmark Generation]] — Deriving harder, longer-horizon tasks from existing high-quality benchmarks to cheaply restore headroom, as with OSWorld.
- [[Training-Evaluation Flywheel]] — The loop in which post-training insights improve RL environments and evaluation failure modes improve post-training algorithms.
- [[GRPO]] — The RL algorithm whose performance boundary Scale reports pushing via rubric-based reward.
- [[Tool Interface Neutrality]] — The finding that capable models adapt to whichever tool interface is available, making the CLI-versus-MCP choice largely moot.
