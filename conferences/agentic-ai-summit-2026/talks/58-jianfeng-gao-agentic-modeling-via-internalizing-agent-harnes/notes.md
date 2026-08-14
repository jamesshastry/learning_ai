---
type: Talk Notes
title: "Agentic Modeling via Internalizing Agent Harnesses"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "58"
speaker: Jianfeng Gao
speaker_org: Microsoft Research
track: atlas
session_type: keynote
video: https://youtube.com/watch?v=5TsK2jwksdk
tags: [agentic-modeling, agent-harness, reinforcement-learning, rl-environments, post-training, test-time-learning, swe-bench, gflownet]
timestamp: 2026-08-13T00:00:00Z
---

# Agentic Modeling via Internalizing Agent Harnesses

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Jianfeng Gao (Microsoft Research)
**Video:** [YouTube](https://youtube.com/watch?v=5TsK2jwksdk)

## TL;DR
Pre-trained LLMs are "talkers," not "doers," and today we bridge that gap with an agent harness — a stack of hard-coded modules for memory/context management, tool use, prompt building, action parsing, task decomposition, and error recovery. Gao argues the next paradigm of AI modeling is *internalization*: distilling those harness-provided capabilities back into the model itself via supervised learning and RL on agent trajectories, so that "harness is like the training data to agentic modeling just like the internet data to model pre-training." That closes a data flywheel — better harnesses produce richer trajectories, which produce more capable models, which enable better harnesses. He sketches the three components this requires (agent + harness, RL environments, model trainer) and previews one MSR project per component: an open-source environment-service ecosystem with an OS-like sandbox runtime and three agent recipes (software engineering, GUI navigation, personal assistant), a test-time-learning framework (Evo Lab) that stores distilled lessons rather than raw experience, and GFlow-IO, an RL method that treats policy learning as distribution matching rather than reward maximization.

## Key Takeaways
- **Agentic modeling** = transforming an LLM from a talker into a doer: an autonomous agent that performs complex tasks by interacting with an environment.
- The **agent harness** is mostly hard-coded code, not models — an information layer (memory/context management, tools, skills), an execution layer (prompt builder, action parser, task decomposition, error recovery), and, critically, a feedback layer that collects agent trajectories for post-training.
- **Internalization** is the distillation of harness capabilities (memory/context management, tool use, planning) into the model via pre-training and post-training — supervised learning or RL.
- Three required components: the agent (MSR does not build frontier LLMs — it consumes Microsoft MAI models, OpenAI models via contract, and hundreds-to-thousands of open models hosted on Azure AI Foundry), the RL environment (RLEs), and the trainer.
- The bottleneck for open agentic-modeling research is **infrastructure, not algorithms**: unlike pre-training, where the internet supplies data for free, trajectories require environments that can run hundreds of thousands of agents in parallel — and community effort has gone into harnesses, not environments.
- The environment service is built around an OS-like **sandbox runtime** that orchestrates and virtualizes container images and exposes a clean interface to agents; Gao's analogy is the conference venue itself — the building supplies power and rooms, each workshop is an agent in its own pod, and the organizer collects and shares the results.
- Three demonstration recipes on top of that environment: a software-engineering agent distilled from ~100,000 trajectories reaching **73% on SWE-bench Verified** — beating many larger open-source models despite the model's small size — plus a GUI-navigation agent and a personal-assistant agent.
- **Evo Lab** targets the failure mode of memory-as-raw-experience: an agent that hoards past trajectories has no idea how to reuse them. Modeled on human learning, it accumulates only what matters — failures to avoid, skills learned once and reusable — into an evolving library across a sequence of tasks.
- **GFlow-IO** reframes RL policy learning as distribution matching rather than reward maximization: solutions are sampled *proportional to their reward* instead of collapsing onto the argmax, which preserves diversity and (Gao claims) is a more cost-effective alternative to GRPO/PPO.
- Cost efficiency for the trainer means **sample efficiency**, not just cheap serving — training a capable model without needing enormous trajectory volumes.

## Detailed Notes

### 00:02 — Three definitions: agentic modeling, internalization, agent harness
Gao (Microsoft Research) frames the talk around three terms. *Agentic modeling* transforms large-scale language models into autonomous agents capable of performing complex tasks by interacting with an environment — the pre-trained LLM "seems to know everything" but struggles when asked to actually do something, so agentic modeling is the process of turning a talker into a doer. The *agent harness* is the bunch of code you couple to the model to compensate for what the model can't do; when people say "AI agent," they usually mean one or more language models plus a harness. *Internalization* is distilling agentic capabilities out of the harness and into the language model — memory/context management, tool use, and planning being the canonical examples — typically via pre-training and post-training with supervised or reinforcement learning.

### 02:38 — The three components of an agentic-modeling stack
The first component is the agent itself. Gao is explicit that his lab does not build frontier LLMs because it is too resource-intensive: Microsoft has a dedicated MAI team shipping in-house models, contracts with OpenAI for frontier models, and Azure AI Foundry hosting hundreds to thousands of open-source models. The lab's focus is instead the enabling technology for the harness, which he decomposes into layers of hard-coded modules: an *information layer* (memory and context management, plus the tool and skill catalog the model calls), an *execution layer* (prompt builder, action parser, task-decomposition modules, error-recovery mechanisms), and — most importantly — a *feedback layer* that collects every trajectory the agents generate. Those trajectories are what refine the underlying model by post-training, and that loop is the key of agentic modeling.

### 05:04 — Environments and trainers
The second component is the environment, often called a reinforcement learning environment (RLE): the place where agents interact with the external world to perform tasks while generating trajectories. The third is the trainer, which uses those trajectories to imbue models with agentic capability through post-training. Gao names reinforcement learning and its variants — on-policy distillation, reverse-KL-divergence algorithms — as the most important methods here, and stresses that cost efficiency matters on two axes: the served model must be cheap, but more importantly training must be *sample-efficient* so that few trajectories suffice.

### 06:21 — Harness as training data: the new data flywheel
The synthesis: a new paradigm in which the harness plays the role that internet data played for pre-training. Because the industry and community are building new agents and harnesses almost daily, a flywheel emerges — distilling agentic capabilities from harnesses yields models better at doing things; those models let us build better agents; better agents solve more sophisticated tasks and emit more sophisticated trajectory data; and the cycle repeats, advancing harness and model together.

### 07:37 — MSR's project portfolio mapped onto the three components
Ongoing MSR agentic research groups cleanly into the same three boxes: model technology to facilitate harness engineering (memory management, test-time learning); environment services hosting RL environments where agents perform tasks and generate trajectories, serving as the training-data source; and the trainer. Gao then previews one recently released or about-to-be-released project per box.

### 09:22 — Open-source environment ecosystem (paper, code, and data "sometime next week")
Despite rapid progress in AI agents, open research on agentic modeling is constrained by infrastructure gaps. In the pre-training era, internet access alone gave you training data; agentic modeling instead requires an environment able to run hundreds of thousands of agents simultaneously to generate trajectory data — and that does not exist yet, because community infrastructure work has targeted the harness rather than the environment. The project is an open-source ecosystem for scalable agentic modeling whose core is a cloud-native environment service providing reusable primitives for sandbox lifecycle management. The sandbox runtime behaves like an operating system for AI agents: an orchestration and virtualization layer managing container images inside the sandbox behind a clean agent-facing interface. Gao's analogy: the building supplies electricity and facilities, each workshop is an agent placed in its own room (a pod), and the conference organizer collects the results at the end and shares them back.

### 12:34 — Three agent recipes as demonstrations
To show the environment works, three agentic-modeling recipes were built on top of it. The software-engineering recipe distills roughly 100,000 trajectories from existing models and reaches 73% on SWE-bench Verified — a result that already surpasses many open-source models despite the small size of the trained model. The other two are a GUI-navigation agent and a personal-assistant agent.

### 13:36 — Evo Lab: test-time learning with an evolving library
The harness-side project is a test-time-learning framework with an evolving knowledge library. Memory is usually treated as storage of raw experience, but raw experience is not learning: you accumulate a pile of past trajectories and have no idea how to apply them to a new task. Human learning is different — Gao never recalls the details of past experience, only what matters: the failures to avoid, and the skills learned once that can be reapplied many times. Evo Lab is designed to simulate that, letting the model accumulate, reuse, and evolve knowledge across a sequence of tasks.

### 14:41 — GFlow-IO: policy learning as distribution matching
The trainer-side project is GFlow-IO. Unlike traditional approaches such as GRPO, it defines policy learning as *distribution matching* rather than reward maximization: trajectories and solutions are sampled proportional to the reward they receive. Gao hopes it can serve as an alternative to the dominant PPO/GRPO family, because it unlocks greater diversity and turns out to be a more cost-effective training method. He runs out of time here and invites offline questions.

## Notable Quotes
- "agentic modeling is the process where we want to turn this talker to a doer."
- "we witness a new paradigm of AI modeling where harness is like the training data to agentic modeling just like the internet data to model pre-training"
- "I never recall all the details of my previous experience. I only remember what matters, right? The failures I try to avoid, the new skills I learned once and I hopefully can apply them multiple times in the future."
- "in this reinforcement learning setting we define policy learning as distribution matching rather than reward maximization."

## Concepts Introduced
- [[Agentic Modeling]] — Turning a pre-trained LLM from a "talker" into a "doer" that performs complex tasks by interacting with an environment.
- [[Agent Harness]] — The mostly hard-coded information/execution/feedback layers wrapped around an LLM to supply memory, tools, planning, parsing, and error recovery.
- [[Internalization]] — Distilling capabilities currently provided by the harness into the model weights via supervised learning or RL on collected trajectories.
- [[Harness-as-Training-Data Flywheel]] — The loop where harnesses generate trajectories that improve models, which in turn enable better harnesses.
- [[Reinforcement Learning Environment]] — Scalable sandboxed infrastructure that lets many agents act in parallel and emit trajectory data; the missing piece for open agentic-modeling research.
- [[Test-Time Learning with an Evolving Library]] — Storing distilled lessons (failures to avoid, reusable skills) instead of raw experience, so knowledge accumulates across tasks.
- [[SWE-bench Verified Agent Recipe]] — A software-engineering agent distilled from ~100k trajectories scoring 73% on SWE-bench Verified, demonstrating the environment service.
- [[GFlow-IO]] — An RL method that treats policy learning as distribution matching, sampling solutions proportional to reward instead of maximizing it.
