---
type: Lecture Notes
title: "Memory and Skills for Agents"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "04"
video: https://youtube.com/watch?v=6zigF2a-2Pw
tags: [agent-memory, skills, progressive-disclosure, skill-induction, lifelong-learning]
timestamp: 2026-09-27T00:00:00Z
---

# Memory and Skills for Agents

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=6zigF2a-2Pw)

## TL;DR

Daniel Fried explains how agents improve across tasks by persisting experience outside the context window. Memory may preserve episodes or facts, while skills encode reusable procedures; both require deliberate creation, retrieval, verification, conflict handling, maintenance, and retirement rather than indiscriminate accumulation.

## Key Takeaways

1. Persistent agent experience can live in the context, external artifacts, or model weights, each with different update speed, cost, fidelity, and portability.
2. Episodes preserve concrete traces, facts capture reusable state, and skills encode repeatable procedures; the right representation depends on future use.
3. Skill packages use progressive disclosure: keep only names and descriptions in context, then load detailed instructions, examples, scripts, or resources on demand.
4. Agents can induce skills from successful or failed trajectories, but admission should be gated by executable tests or a reliable judge.
5. More memory is not always better—irrelevant retrieval, stale facts, brittle code, and duplicate skills can reduce performance.

## Detailed Notes

### From within-task context to persistent experience [00:00-11:59]

Context compaction manages information during one task, but useful behavior should often persist across tasks and sessions. The lecture distinguishes a full episode (the original sequence), a fact (a reusable statement about a user or environment), and a skill (a reusable pattern of action). Context offers high fidelity but is costly and noisy; external artifacts are inspectable and editable; model weights provide broad, fast behavior changes but update slowly and opaquely.

### Authored skills and progressive disclosure [12:00-30:59]

A skill is a reusable instruction package for work that recurs under a stable specification. A typical package has metadata plus detailed markdown and may include scripts, references, or templates. Loading every skill wastes context and distracts the model, so the system initially exposes only a compact index and lets the agent retrieve the selected skill. SkillsBench results show substantial average gains from curated skills, especially when a task receives a small focused set. Skills written without grounding in real attempts are much less reliable.

### Managing external memory [31:00-42:59]

Systems such as MemGPT let the agent read and write external memory through tools. New observations may add, update, delete, or leave entries unchanged, which is essential when user or world facts change. Reflexion-style systems retain natural-language feedback on a failed trajectory and condition a retry on that lesson. Similar-trajectory retrieval can preserve concrete behavior but may be long, noisy, and difficult to transfer.

### Inducing reusable procedures [43:00-58:59]

Repeated action subsequences—such as searching a site or extracting a price range—can be abstracted into a skill and composed into larger solutions. Work such as Voyager and DreamCoder frames this as program induction and library learning. Online systems follow a lifecycle: execute a task, judge the outcome, induce a candidate, verify/admit it, retrieve it for later tasks, and measure downstream outcomes. Text skills are flexible and interpretable; code skills are executable, composable, testable, and token-efficient but more brittle.

### Verification, generalization, and maintenance [59:00-01:08:59]

Code skills can be linted, executed, and tested before admission. Site-specific browser procedures generalize poorly when UI structure changes; PolySkill separates abstract interfaces from site-specific implementations so compositions can be reused. Skill libraries need repair and retirement as environments drift. Usage and success statistics support consolidation, while excessive retrieval should be penalized because unrelated memories can distract the agent.

### Learning from success and failure [01:09:00-01:15:19]

Failure traces can help when transformed into general strategies, but can hurt when stored as raw behavior for imitation. The value of induced memory depends strongly on judge quality. Human authorship is preferable when correctness is normative, provenance matters, or policy is already known; agent induction is attractive when outcomes are cheap to execute and verify at scale.

## Notable Quotes

> “Today we’re going to be focusing on storing things outside of the context window.” [05:15]

> “You should reach for a skill when you want to do something repeatedly following… a fixed specification.” [15:15]

> “Retrieving additional experiences can cause performance to degrade.” [01:10:19]

## Concepts Introduced

- [[External Agent Memory]] — persistent state stored outside the active prompt
- [[Episode Memory]] — a retained interaction trajectory
- [[Fact Memory]] — a reusable, updateable statement about a user or environment
- [[Agent Skill]] — reusable instructions or executable procedure for a recurring task pattern
- [[Progressive Disclosure]] — loading detailed skill content only after selecting it from a compact index
- [[Skill Induction]] — generalizing reusable behavior from completed trajectories
- [[Skill Admission]] — verifying a candidate skill before adding it to memory
- [[Memory Consolidation]] — merging, repairing, and retiring accumulated memories or skills

## Connections to Other Lectures

Lecture 03 manages bounded state within a task; this lecture externalizes reusable experience across tasks. Lecture 05 uses retrieved skills as building blocks in plans. Coding and computer-use lectures provide environments where executable skills can be tested, composed, and maintained.

## Open Questions

- What should be preserved exactly as an episode versus generalized into a skill?
- How can a system estimate whether retrieving another memory will help or distract?
- Who should own verification and retirement decisions for high-impact skills?
