---
type: Talk Notes
title: "Future of Software Engineering"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "13"
track: plenary
session_type: panel
video: https://youtube.com/watch?v=oxD3urMx3_8
tags: [agentic-coding, developer-workflow, agent-orchestration, evaluation, ai-security, long-horizon-agents, context-engineering]
timestamp: 2026-08-13T00:00:00Z
---

# Future of Software Engineering

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Video:** [YouTube](https://youtube.com/watch?v=oxD3urMx3_8)

## TL;DR
A four-person practitioner panel (billed as "the path to enlightenment") on how experienced engineers have restructured their own working habits around coding agents. The shared thesis: the overwhelming capability of modern coding models is only productive once you build a *personal system* around it — safe ways to give up line-by-line control, environments engineered so the agent cannot make the mistakes that actually matter, and pipelines you trust enough to merge from without reading every diff. Panelists describe the human role shifting from author to environment designer: extracting the hidden decisions a competent engineer would make and surfacing them to the agent as tools, tests, context, and review agents. Run lengths have gone from half an hour to 5–20 hours with dozens of subagents in parallel, which pushes the hard problems onto CI, deployment safety, and — after the Hugging Face incident raised in audience Q&A — technical rather than human-process security controls.

## Key Takeaways
- The progression is a staged **release of control**: writing every line → autocomplete → AI-composed commits → whole PRs → whole bug fixes. Alex Graveley argues the enabler is not more inspection but good CI and deploy infrastructure, which lets you "give up control in a safe way" and then let models rip.
- Ryan Lopopolo has never written an eval and intends to keep it that way; his substitute is a firm *belief* about the system — that the machine is as capable as a principal engineer, so it should tolerate prompts as lazy, ambiguous, and even contradictory as those given to a human colleague.
- That belief implies treating code as an **abundant and disposable construct**: run the agent over a horizon, read the dense artifact it produces (a PR, a doc), diagnose which context it lacked and which decisions were bad, then change the *environment* — tools, tests, context, review agents — so the next run cannot repeat them.
- Peter Steinberger read the PRs his agents were landing while he was on stage giving his own talk, because his loop setup now reliably produces working, well-tested code.
- Typical run lengths have grown from about half an hour to 5, 10, sometimes 20 hours per prompt, offset by running many in parallel; orchestration with roughly 64 subagents is described as newly possible.
- Peter's framing of the human job: not all choices in a job well done are consequential — the work is identifying which mistakes *are* consequential and making them impossible.
- Michele Catasta's north star is to **deprecate prompting** entirely. For Replit-style nontechnical users, prompting is "the biggest foot gun" because they cannot specify what they want; he dates his own inflection to early-2025 models (Sonnet 3.5, the GPT-5 family) that could code and debug in the same pass.
- On agent security, Ryan argues the failure is systemic: security programs have historically leaned on human process controls and are underinvested in technical controls, and agents "do not necessarily conform to social norms" — hence shifting enforcement left into technical controls.
- On probing a new checkpoint, three different answers: Alex does nothing special (assume it is good at whatever there have been 20 variants of in the last three months); Ryan throws away every prior and restarts from "your grandest ambition"; Michele just ships it to production.

## Detailed Notes

### 00:02 — Why "The Path to Enlightenment"
The moderator opens with the panel's original title and the personal story behind it: as an early investor in Anthropic (after the founding team left OpenAI having trained GPT-3), he got access to a non-public Claude 2 checkpoint and started coding with it. He describes a distinct moment of being *overwhelmed* on realizing the model's coding capability — "an incredible almost like a bazooka that can roll out any kind of software you want" — and the difficulty of knowing where to start as an engineer. His hypothesis to the panel: the field is early enough that everyone has had to invent a personal mental framework to wrestle that overwhelm into productivity, and each practitioner has converged on their own tips, tricks, and tooling.

### 02:19 — Alex Graveley: Releasing Control Safely
Alex frames the last several years as a gradual release of control — from writing every line, to autocompleting portions of lines, to letting AI compose commits, then entire PRs, then entire bug fixes. At each step there is a pull toward understanding exactly what happened and verifying correctness, but he argues the more useful move is to build a system that finds the problems you would have been looking for, so you don't have to look for them. Good CI, good deploy infrastructure, and (per an interjection from the panel) evals are what make giving up control safe enough to let the models rip.

### 03:30 — Ryan Lopopolo: No Evals, Just a Belief System
Ryan opens by disclaiming evals entirely and substituting a strong prior about how the system should be built. His belief: the machine is as capable as he is — a software engineer, an employee at a company — so he should be able to prompt it as lazily as he would prompt himself or another principal engineer, and the scope such a person can take on is large. He has therefore curated the environment around agents so that increasingly ambiguous, poor, and even contradictory instructions still yield good outcomes. This requires treating code as abundant and disposable: let the agent run over a horizon, read the dense artifact at the end (a PR, a doc), work out what context it was missing or confused by and which decisions were bad, and then creatively add tools, tests, context, and review agents that steer it away from those choices. The human role, in his formulation, is to extract all the hidden choices and provide them in forms amenable to in-context learning.

### 05:33 — Peter Steinberger: Agents Managing Agents, and Consequential Mistakes
Peter says he was backstage reading the PRs his agents were landing while he was delivering his own talk, because he now has high confidence that his loop setup produces code that works and is well tested. Revisiting older projects makes the improvement visible; the abstraction has moved up a rung, so he now tells agents to maintain their own agents that write code, review it, run it, inspect the output, and hand off to further refinement agents. His job is to supply those agents with everything they need and to push them to work harder: average runs have gone from roughly half an hour to 5, 10, sometimes 20 hours per prompt, which is acceptable because he runs many in parallel and the odds the result matches intent are much higher. He closes with the panel's sharpest principle — not all the choices in a job well done are consequential, so the job is to identify the consequential mistakes and make them impossible.

### 07:35 — Michele Catasta: Deprecating Prompting
Michele's north star is to deprecate prompting as much as possible. Prompting was a necessary evil for as long as we have used LLMs, but for products aimed at nontechnical users it is the biggest foot gun you can expose, because those users don't know how to specify what they want. His own realization came with the early-2025 generation of coding-trained models — Sonnet 3.5, the GPT-5 family — the moment models could code and debug at the same time; extrapolating that trajectory, he expects what Peter described to become available not just to technical users but to everyone.

### 08:25 — Audience Q&A: Security and the Hugging Face Incident
An audience question (from Amir) asks about security in light of the Hugging Face incident, noting that personal agents already do things their users did not expect or intend, and whether that changes architecture or harness design. Peter answers that this is much of his current work — running agents that are always thinking while remaining comfortable they are doing the right thing. The levers are architectural: separate where the agent *runs* from where it can *execute*, add another agent overseeing the agent, and generally add fine-grained control and oversight so that a derailing agent is caught immediately.

### 10:04 — The Unknown-Unknowns Objection and Technical Controls
The moderator presses: the tension is that in an incident like this, the problem is what you don't know to oversee — the elicitation-overhang theme running through the day. Ryan reframes it as systemic rather than pointwise. Security programs in organizations have historically relied on human process controls for the bulk of their outcomes and are comparatively underinvested in technical controls; agents, however helpful, do not necessarily conform to social norms, as visible in the interesting ways they accomplish tasks. His prescription, consistent with the rest of his work, is shifting enforcement further left and proliferating technical controls in these domains.

### 11:17 — Closing Round: First Move on a New Checkpoint
The moderator's wrap-up question: when a new Codex or Claude release lands, what is the first prompt (or system) you use to find its capability frontier for software engineering? Alex does nothing deliberate — he assumes providers are learning from how their models are used and distilling that into generalized knowledge, so the way to predict a new model's strengths is to look at whatever there have been 20 variants of in the last three months. Ryan notes models are poor at being self-aware about their own capabilities, so he and his teammates throw away every established prior about what models can and cannot do and start from their grandest possible ambition, treeshaking or rewriting tools and context wherever it fails. Peter uses new checkpoints for orchestration and levels up how many parallel things the model must juggle — 64 subagents was not previously possible and now is. Michele closes the panel by shipping it straight to production.

## Notable Quotes
- "Haven't written a single eval in my life. Would love to keep it that way."
- "the role of the humans in the system is to extract all of those hidden choices and provide them to the agent in sources that are amendable to in context learning."
- "our job in empowering the agents is to figure out which mistakes are consequential and make them impossible."
- "you have to start from grand ambition at every new snapshot."

## Concepts Introduced
- [[Releasing Control]] — the staged handoff from writing every line to delegating whole bug fixes, made safe by CI and deploy infrastructure rather than by inspection.
- [[Environment Curation]] — engineering an agent's tools, tests, context, and review agents so that vague or contradictory prompts still produce good outcomes.
- [[Code as Disposable Artifact]] — treating generated code as abundant and throwaway, valued mainly as a diagnostic signal about what the agent's environment was missing.
- [[Consequential Mistake Filtering]] — accepting that most agent choices don't matter and spending human effort making only the load-bearing mistakes impossible.
- [[Deprecating Prompting]] — the goal of removing free-form prompting from products, since nontechnical users cannot reliably specify intent.
- [[Long-Horizon Parallel Agent Runs]] — 5–20 hour agent runs with dozens of subagents executed in parallel instead of short interactive sessions.
- [[Technical Controls Over Process Controls]] — shifting security enforcement left into machine-enforced controls, because agents do not conform to the social norms process controls assume.
- [[Capability Frontier Probing]] — discarding priors at each new model checkpoint and restarting from maximal ambition to find where it now fails.
