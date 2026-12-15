---
type: Lecture Notes
title: "AI Agents for Human Work"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "17"
video: https://youtube.com/watch?v=rhj9AdsWDYM
tags: [future-of-work, benchmarks, evaluation, rubrics, human-work]
timestamp: 2026-12-14T00:00:00Z
---

# AI Agents for Human Work

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=rhj9AdsWDYM)

## TL;DR

Guest speaker Zora Wang gives a reality check on agents and work. Agents score well on some tests, but those tests cover only a small part of human work. Good tests need real tasks, tools, data, and checks, and good work needs more than correctness.

## Key Takeaways

1. The best agents get only about 20% on the Remote Labor Index, despite high coding scores.
2. Weak tasks, tools, or data can give a wrong picture of real work.
3. Programs can check coding and math. Open-ended work needs rubrics, which are hard to write well.
4. People must review and use agent output, so cost, safety, and privacy matter too.
5. Work will change, but it is not fixed. Judgment and checking matter more.

## Detailed Notes

### A reality check [00:00-09:56]

An Anthropic study found heavy Claude Code use for software tasks. METR found that task length almost doubles every several months, but it counts success at 50%. High-risk work may not accept less than 90%, and human time is a weak measure of difficulty. Tests focus on engineering, about 5% of human work. Agent patches are also much longer than human patches, so they are hard to review. Solo rankings can differ from rankings for work with people.

### Where tasks come from [09:57-21:03]

O*NET lists thousands of United States jobs and their tasks. GDPval experts wrote 220 tasks, each taking many hours. The Remote Labor Index collected more than 200 freelancer projects, mainly from Upwork. JobBench picks tasks people want automated. Recorded screens and clicks scale better, but they need cleaning and raise privacy concerns. Agent-proposed tasks tend to stay simple. Construct validity asks if a score supports the claim. Reused templates and sets of hundreds weaken tests.

### Environments and data [21:04-31:12]

Teams can host open source tools, such as Rocket.Chat for Slack, or download software into a sandbox. Gym Anything uses O*NET to rank software by job use. Data inside the tool matters too. Teams collect real data, as WebArena did, or have models make data from seed tasks. Data should look real, vary, and include distractors. Licenses may leave LibreOffice in place of Google Docs. Private finance spreadsheets also differ greatly from simple test tables.

### Checking open-ended work [31:13-53:25]

Programs check coding tests and Lean proofs clearly. Keyword checks say little about whether slides look good or convey value. The common method gives a language model judge a rubric, with pass or fail for each item. Experts, models, agent failures, or human feedback can shape rubrics. Judges still favor their own model, vary, and judge visual work poorly. Weak rubrics may not separate good and bad work, and experts disagree. Live tests need fresh tasks from people, added cheaply.

### More than correctness [53:26-01:02:25]

People want different amounts of control. In one web study, users could pause an agent, act, or hand control back. Their habits could train an agent to stop before a user steps in. Agents can also waste time. The lecture cites over 10,000 agents on math work and hundreds of hours on research. Broad access has let agents delete files without permission. Automation also centers on tasks people enjoy, not only dull tasks.

### The future of work [01:02:26-01:12:45]

Wang notes that she is not an economist. One paper said about 80% of the United States workforce would have some tasks affected. A survey of over 100 jobs still found many tasks workers want automated. New jobs appear too, such as forward deployment engineers. In software, deciding what to build and how to check it matters more. Junior doctors write records to learn what to ask. Students likewise learn by making projects themselves.

## Notable Quotes

> “We're only saying they get higher scores on this 5% of human work.” [04:44]

> “Task correctness is only one dimension of things that we care about in practice.” [53:32]

> “The goal is not the artifact, but the goal is the process of you guys creating those artifacts.” [01:11:24]

## Concepts Introduced

- [[Construct Validity]] — whether a score supports the claim being made
- [[O*NET Database]] — United States jobs and their tasks
- [[Desired Automation]] — tasks people want agents to automate
- [[Sim-to-Real Gap for Digital Agents]] — test tools and data differ from real ones
- [[Verifiable Tasks]] — tasks a program can check clearly
- [[Rubric-Based Evaluation]] — a judge marks each rubric item pass or fail
- [[Evolving Rubrics]] — rubrics improved from failures or feedback
- [[Self-Bias in LLM Judges]] — a judge favors its own model's work
- [[Live Benchmarks]] — tests that keep adding fresh tasks

## Connections to Other Lectures

Lectures 06 and 07 built coding and computer use agents. This lecture asks how far their tests reach. Lecture 13 covered safety, which returns here as access and private data. Lectures 18 and 19 take up other agents and people. Critics in lecture 20 and trust in lecture 22 link to judges and review.

## Open Questions

- How can teams build live tests at scale without losing real tasks?
- How should rubrics handle experts who disagree?
- Which tasks should stay with people because they train them?
