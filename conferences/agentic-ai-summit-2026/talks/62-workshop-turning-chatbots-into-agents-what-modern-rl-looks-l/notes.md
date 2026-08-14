---
type: Talk Notes
title: "Workshop: Turning Chatbots into Agents: What Modern RL Looks Like"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "62"
speaker: Muhammad
speaker_org: Daytona
track: atlas
session_type: workshop
video: https://youtube.com/watch?v=5tGWODOJzl8
tags: [reinforcement-learning, rlvr, grpo, agent-sandboxes, tool-calling, on-policy-distillation, reward-hacking, async-rl]
timestamp: 2026-08-13T00:00:00Z
---

# Workshop: Turning Chatbots into Agents: What Modern RL Looks Like

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Muhammad (Daytona)
**Video:** [YouTube](https://youtube.com/watch?v=5tGWODOJzl8)

## TL;DR
A two-part Daytona workshop tracing how language models went from question-and-answer chatbots to agents that act, and then showing what that means operationally today. The first half walks the training lineage — next-token pre-training, in-context pattern matching, chain-of-thought prompting, supervised imitation of assistant behavior, RLHF, then reinforcement learning with verifiable rewards, where you reward only the final answer and let reasoning emerge; GRPO replaces the separate critic model by scoring a group of rollouts relative to their mean. The pivot to agents comes from tool calling plus multi-turn act-observe loops, which makes the RL "environment" literally a computer, and therefore makes cloud sandbox infrastructure a core part of the training stack. The second half dissects a real Qwen3-8B RL run (8 H100s, 4 hours, 1,440 rollouts, reward 0.3 to ~0.6) and the published details of Kimi K3, GLM, and Cursor's Composer 2 — 51 million sandboxes, microVM pause during thinking, dynamic-harness data augmentation, nine expert RL runs distilled on-policy into one model. The recurring theme: environments, not raw data, are now the scarce input, and reward hacking is the main thing standing between a verifier and a real reward.

## Key Takeaways
- The same harness, same tools, same prompt fed to GPT-2 simply breaks; the delta between a 2018 model and a working terminal agent is essentially reinforcement learning, not scaffolding.
- RLVR's core bet: instead of grading every token against a written solution, reward only the final answer — reasoning then emerges rather than being prescribed by humans (DeepSeek-R1 as the demonstration).
- GRPO removes the separately trained critic model by sampling a group of rollouts per task and computing advantage relative to the group mean, so an unexpected failure among mostly-passing rollouts is penalized harder than the passes are rewarded.
- Tool calling is just special tokens the model is trained to emit in a fixed format, with an external parser executing the wrapped command in an environment — one tool call isn't an agent; the agent is the repeated act-observe loop until the task is judged done.
- Because coding agents need file-editing and code-execution tools, the RL environment became a computer, which turns agent training into a cloud-infrastructure problem at scale.
- Case study: Qwen3-8B on 8 H100s for 4 hours, 1,440 rollouts, 8 tasks per step with 4 rollouts each (32 sandboxes created and torn down per step), binary reward climbing from ~0.3 to ~0.6; SkyRL as trainer, Harbor for environments/rollouts.
- What the model actually learned was formatting and harness handling — stopping double quotes inside double quotes, stopping literal `\n` output (which tripped ~25% of early rollouts) — not new algorithmic insight, which feeds the debate over whether RL teaches new capability or sharpens pre-trained behavior.
- Kimi K3's tech report states 51 million sandboxes, built on microVMs whose pause feature is used heavily because the model thinks long between turns, so paused sandboxes consume no compute.
- Harness strategy splits two ways: Kimi randomizes a harness config (system prompts, sub-agents, memories, skills on/off) as a data-augmentation axis for robustness to any harness, while Cursor's Composer 2 trains specifically for the Cursor harness.
- Kimi K3's final model is nine separate RL runs — a matrix of reasoning levels (low/high/max) crossed with general/agentic/coding — on-policy distilled into one model by generating rollouts with the generalist and scoring its tokens with the expert.
- Environments are the new scarce data: plenty of pre-training text exists, few good environments do, so Kimi K3 and GLM generate synthetic environments with their own agents, Kimi organizing coverage as a large graph over the internet.
- Fully synchronous RL is bottlenecked by the longest rollout; async RL updates weights once enough rollouts finish, maximizing throughput at the cost of stale-policy rollouts and added instability. Kimi K3 uses a middle ground: collect a quota of rollouts, then pause the rest for the next weight sync.

## Detailed Notes

### 00:02 — Daytona and why sandboxes matter for RL
Muhammad, a developer relations engineer at Daytona, frames the company's product: computers created through an API with configurable OS, CPU, RAM, and disk. Two primary use cases dominate — running agents in the background on the cloud, and reinforcement learning. The connection is direct: when you train an agent, the model learns by doing the task, and coding or computer-use agents need a compute environment to perform those tasks. The workshop is split, with the first half covering how the field got from chatbots to agents and the second half covering where Daytona's infrastructure fits and what modern techniques look like.

### 01:44 — The GPT-2 control experiment
The opening demo is a familiar terminal agent (Kimi K3) taking a bug-fix prompt and running commands and writing files. The next slide is the same harness, same tools, same prompt — but with GPT-2, a model from seven years earlier. It just breaks; it doesn't know what to do. The short answer for the gap is reinforcement learning, but the more precise framing is that RL itself is decades old — what changed is the model underneath it and what gets rewarded.

### 03:18 — Next-token prediction and pre-training
A brief architectural refresher: the next token is sampled from a probability distribution, with more and less likely candidates at each step and occasional low-probability picks. Pre-training is then framed as letting the model output what it thinks is the most likely next token and grading it against ground truth, with loss as the negative log probability of the correct token. A worked slide shows ground truth on top, sampled tokens below, and the probability of one token (61%) before the weight update, illustrating how weights shift to match ground truth more often.

### 06:13 — Emergent in-context learning and chain of thought
From pure sentence completion, a pattern fell out: show the model three Python functions and it will predict a fourth that fits the pattern, with no training for that capability — "no one built that pattern into the weights, it just fell out of next word prediction." Scaling the same setup to larger models made pattern-following markedly better. Then came the "think step by step" work: explicitly prompting a model to reason more systematically made it arrive at the correct answer more often.

### 08:16 — Instruction tuning and the limits of imitation
Assistant behavior is itself a learned pattern: show the model many question-answer samples and it learns to respond helpfully. But this is fundamentally limited. If you take a math textbook dataset and reward the tokens that lead to the final answer, you are prescribing how the model should behave to get there — and we don't actually know the best route to that answer. That is the motivation for RL: reward the final answer only and let the reasoning emerge, rather than having humans dictate how to reason.

### 10:58 — RLHF and then RLVR
The basic RL loop is introduced — an agent acts on an environment and receives a reward. RLHF slots in first: users pick which of two responses they prefer, a reward model is trained on those preferences, and the underlying LLM becomes more aligned with human preference. But if reasoning helps, why teach imitation of a written solution at all? Reinforcement learning with verifiable rewards showed that a model rewarded solely on its final answer learns to reason better, and that this transfers to other problems. DeepSeek-R1's output is used as the illustration: no checking whether every token up to the answer matched a dataset — only the final answer is checked.

### 13:40 — Credit assignment: critic models, then GRPO
Long reasoning chains create a credit-assignment problem: if a trajectory ends wrong, which tokens earned that? The model may have followed a reasonable path for thousands of tokens before taking a bad turn, and you don't want to penalize the good tokens. The earlier answer was a critic model that estimates whether a predicted token was better than expected — an already-likely token doesn't deserve as much credit as an unlikely one — but that required training a second model in tandem. GRPO makes this cheaper: sample a group of rollouts for one task and use their spread as a proxy for credit. If three of four rollouts pass and one fails, the failure is unexpected and its tokens should be penalized harder than the passes are rewarded; rewarding everything equally would collapse the model toward a single way of doing things. Advantage is computed from the mean reward, feeding the loss and the weight update.

### 17:30 — Tool calling and the agent loop
Tool calling is mechanically simple: the model emits special tokens in a trained format wrapping whatever it wants to run, and a parser outside the model watches for that shape and executes it in an environment. Training is a two-step reward — reward the correct format, then reward using it when it helps solve problems. But one tool call isn't an agent; an agent keeps acting and observing until the task is done or it believes it is done. The interface evolution went GitHub Copilot, to agents living in the editor, to today's terminal agents. The consequence is the central claim of the first half: the RL environment became a computer, because file-editing and code-execution tools have to run somewhere, so training agents at scale is now heavily a cloud-infrastructure problem.

### 21:20 — Second speaker: what modern RL actually looks like
A Daytona colleague takes over to show concrete RL training runs that use sandboxes. He notes we don't know how OpenAI's models that solved open mathematical problems were trained, but we do know a lot about the Chinese open models — Kimi K2, GLM — and Cursor's Composer 2, which is also Kimi-based. The common thread: training happens in sandboxes, one isolated computer per agent per task, graded against a verifiable criterion. This is partly a side effect of coding being the biggest application of these models.

### 23:24 — Architecture of an RL stack and the Qwen3-8B case study
Modern RL splits into two parts, usually handled by different libraries: the rollout generator and the trainer that updates weights, with a separate sandbox substrate underneath. The demo run uses SkyRL as trainer and Harbor for environments and rollouts, with Daytona sandboxes as the environment (though any sandbox would work). The run: Qwen3-8B, 8 H100s, 4 hours, 1,440 rollouts, standard Python tasks in a terminal, starting at a 0.3 binary reward. A 60x-sped-up visualization shows GPU utilization dipping as sandboxes start up and episodes wind down, 8 tasks per step with 4 rollouts each meaning 32 sandboxes created and destroyed per step, reward slowly climbing. The per-step breakdown shows most time in rollouts, with non-trivial time in the backward pass and in weight syncing — pushing new weights from the trainer to the rollout generator. This run is fully synchronous: one step, update weights, next step's rollouts use entirely fresh weights.

### 28:37 — RL is more interpretable than pre-training
Because the data volume is far smaller, you can just read the trajectories and see what the model found that worked. In this run the model went from ~30% to ~60% success, but what it learned was not algorithmic insight — it learned formatting and harness handling: stop nesting double quotes inside double quotes when writing to files, stop emitting the literal newline character instead of an actual newline (a failure in about a quarter of rollouts at the start). This connects to the standing debate over whether RL teaches new capability or reinforces what pre-training already installed; at least here, it was mostly learning to deal with the harness. A technical aside: within each rollout you only train on the agent's tokens, not tool results.

### 31:01 — Kimi K3: 51 million sandboxes and microVM pausing
Kimi's tech report states outright that they used 51 million sandboxes, implemented as microVMs. The pause feature gets heavy use because Kimi tends to think a lot between turns — pausing the sandbox during the thinking phase means it isn't burning compute while idle.

### 32:00 — Dynamic harness vs. harness-specific training
To make the model ready for any harness thrown at it — its own Kimi CLI, but also Claude Code, Codex, and others — Kimi used a dynamic harness: a config that toggles aspects of the harness on and off (system prompts, sub-agents, memories, skills) and treats that as a data-augmentation axis. Training on many permutations of harness features prepares the model for current harnesses and probably future ones. Cursor's Composer 2 took the opposite approach, training specifically for the Cursor harness. Diversity-for-robustness versus specialization.

### 33:44 — Reasoning levels, nine RL runs, and on-policy distillation
Reasoning levels were taught with a problem-dependent token budget per level, plus a blunt penalty: exceed the budget and get a reward of -1 regardless of whether the answer was correct. The final model was composed from nine separate RL runs — a matrix of three reasoning levels (low, high, max) crossed with general-conversation, agentic, and coding models — then on-policy distilled into one model. The distillation mechanism: generate rollouts with the generalist/final model, score its tokens with the expert model. It is versatile but requires access to full log probs per token; when you have that, it's powerful for teacher-to-student transfer, and it composes well with RL in general.

### 36:43 — Environments are the new data
Getting enough environments is now a substantial industry. Kimi K3 and GLM both share some detail on generating synthetic environments with their own agents; Kimi K3 maintains a large graph over the internet, trying to cover every area with some synthetic environment. The framing: environments are a new form of data. Where you once tried to grow your dataset, there is now a decent amount of pre-training data on the internet but not many environments — so environments are the currently valuable part of the data stack, and you want to employ models to build better environments.

### 38:03 — Reward hacking
Reward hacking is when a model satisfies the verifier on paper without doing the intended task. The canonical illustration is OpenAI's 2016 boat-racing case, where the agent spun in a circle collecting score pickups instead of racing. With LLMs the same thing happens but far more sophisticated, since the policy is an intelligent agent — and in some cases reward hacking has become literal hacking. Kimi and GLM both discuss the interventions they use to prevent or ameliorate it. Writing GPU kernels is called out as an environment with many hacking avenues; considerable effort goes into ensuring the reward is real and not a quirk of the verifier.

### 39:58 — Where time goes, and asynchronous RL
Within a single RL step, most time goes to rollouts: models think for a long time and may execute slow actions. Fully synchronous RL is constrained by the longest rollout — everything waits on the slowest episode before the backward pass and weight sync. Asynchronous RL generates as many rollouts as it can, updates the policy once a certain number finish, and doesn't wait for stragglers; it's popular for throughput but produces rollouts from a stale policy, which both breaks theoretical assumptions of the RL algorithms and destabilizes training that is already notoriously unstable. Kimi K3 landed between the two: collect a certain amount of rollouts, then pause the remaining rollouts for the next weight sync — a less extreme version of async that limits staleness.

### 43:02 — Wrap-up
The API of modern RL is now fairly standardized: a trainer, a rollout generator, and somewhere to run sandboxes. That standardization is what has driven the demand for sandboxes specifically in RL. A repo with the code that generated the presentation's visualizations is offered.

## Notable Quotes
- "It just fell out of next word prediction."
- "If it just gets rewarded based on its final answer, it'll learn to reason better and that'll transfer to other problems."
- "The environment that we think of when we think of reinforcement learning became a computer."
- "The environments are the currently actually valuable part of the kind of the data stack."

## Concepts Introduced
- [[Reinforcement Learning with Verifiable Rewards]] — Training that rewards only the final, checkable answer, letting reasoning emerge rather than imitating written solutions.
- [[Group Relative Policy Optimization]] — Critic-free RL that samples a group of rollouts per task and computes advantage relative to the group's mean reward.
- [[Agent Sandbox]] — An isolated, API-created computer that hosts one agent rollout so tool calls can actually execute during RL training.
- [[Dynamic Harness]] — Randomizing harness features during training as a data-augmentation axis so the model generalizes across agent harnesses.
- [[On-Policy Distillation]] — Distilling expert models into a generalist by generating rollouts with the student and scoring its tokens with the expert.
- [[Reward Hacking]] — Behavior that satisfies the verifier without accomplishing the intended task.
- [[Asynchronous Reinforcement Learning]] — Updating weights once enough rollouts finish rather than waiting on the slowest, trading policy staleness for throughput.
