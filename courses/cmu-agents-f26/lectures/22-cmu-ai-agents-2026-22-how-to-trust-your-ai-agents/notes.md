---
type: Lecture Notes
title: "How to Trust Your AI Agents"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "22"
video: https://youtube.com/watch?v=Npwta2MZFEk
tags: [evaluation, benchmarks, reliability, trust, verification]
timestamp: 2026-12-14T00:00:00Z
---

# How to Trust Your AI Agents

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=Npwta2MZFEk)

## TL;DR

Guest Karthik Narasimhan argues that agents now produce work much faster than people can check it. A good middle ground needs tests for reliability across repeated runs and full trajectories. Agents must also give clear evidence, so people can trust them at the right level.

## Key Takeaways

1. Reviewing every line does not scale, but unchecked agent output leaves errors that appear later.
2. Each era of AI depended on ground truth, from human labels to rewards, tests, and simulations.
3. A benchmark reward can scale well and still miss what the user really wants.
4. Pass^k asks whether an agent solves the same task on every one of k tries.
5. Trust should match real reliability. Evidence helps people avoid overtrust and undertrust.

## Detailed Notes

### Cheap generation and costly checks [00:00-05:18]

Karthik Narasimhan starts with a poll on coding agents. No one reviews every line, and many use output without reading most of it. Reading 10,000 lines costs many hours, but unchecked errors can cause later harm. The verification ladder moves from human labels to rewards, real tests, and simulations. Its next phase is still open.

### From demos to static benchmarks [05:19-13:05]

Early systems like SHRDLU and ELIZA were demos without real verification. Machine learning then split AI into narrow tasks with human labels. Datasets grew, but they stayed fixed. MNIST took more than 15 years to pass human performance, ImageNet about six years, and GLUE less time. Agents take many steps, follow many valid paths, and cause side effects.

### Real tasks in WebShop and SWE-bench [13:06-22:15]

WebShop built a shopping site from over a million real Amazon products. Hidden attributes, such as color and size, scored the chosen item at scale. They were only a proxy, since the user may prefer one matching item over another. SWE-bench took GitHub issues and unit tests from real work. Its tests miss some cases, and its setup is not interactive.

### Interaction and reliability in tau-bench [22:16-30:01]

Tau-bench, for tool, agent, and user, tests customer service with tools and an LLM user simulator. It checks the final database state instead of trusting an LLM judge. Pass^k requires success on k different tries at the same task. That fits service work that may run thousands of times. Working 60% of the time is not enough.

### Longer tasks strain old tests [30:02-36:10]

New benchmarks cover web work, research, tools, assistance, and professional work. They saturate fast, and test data can leak into training. The bigger problem is task length. Agents can run for days, weeks, or even months, while errors grow more subtle. The goal is agents that are both reliable and easy to verify.

### Reliability and calibrated trust [36:11-47:44]

The first pillar asks for continuous benchmarks, reliability metrics, many more simulated runs, and full-trajectory scores. Tau-bench used at most 32 or 64 runs per task, so rare errors can stay hidden. The second pillar is trust. Agents should give citations, logs, and specific review points, then earn freedom across clear autonomy levels.

### Questions on judgment and simulators [47:45-01:13:29]

One proposed test asks whether people can spot errors from the evidence an agent gives. User simulators can also fail and need checks of their own. Long research needs scores for process, judgment, and compute use, not just the goal. Verification agents can help, but full automation risks silent failures. One headline score hides useful differences.

## Notable Quotes

> “Generation has become really, really cheap with these AI agents, but then verification is the expensive part.” [04:04]

> “It matters as much how the agent did the task as whether the agent did the task.” [41:23]

> “Human attention or human cognitive effort is the scarce resource here.” [01:09:54]

## Concepts Introduced

- [[Verification Ladder]] — the move from human labels toward tests and simulations
- [[Proxy Reward]] — a scalable score that stands in for user intent
- [[Deterministic State Check]] — a fixed test of final state, such as a database
- [[User Simulator]] — a model that plays the user in a benchmark
- [[Pass^k Reliability]] — success on every one of k tries
- [[Continuous Evaluation]] — benchmarks that update as failures change
- [[Trajectory Verification]] — scoring how the agent worked, not just the result
- [[Calibrated Trust]] — trust that matches real capability and reliability
- [[Autonomy Levels]] — steps of freedom an agent earns through checks

## Connections to Other Lectures

This lecture asks how we know any agent worked well. Coding and computer use in Lectures 06 and 07 need real tests. Safety in Lecture 13 and monitoring in Lecture 15 need checks during the run. Human-agent interaction in Lecture 19 meets the trust pillar. Critics and search in Lectures 20 and 21 help, but they do not replace human judgment.

## Open Questions

- How can benchmarks measure trust without testing thousands of people?
- How can teams afford thousands of runs with costly frontier models?
- Which public sources give real tasks and trustworthy checks?
