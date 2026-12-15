---
type: Lecture Notes
title: "Deep Research Agents: Evaluation, Training, and Search"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "10"
video: https://youtube.com/watch?v=nKUBrXFQBUM
tags: [deep-research, retrieval, benchmarks, rubrics, reinforcement-learning]
timestamp: 2026-12-14T00:00:00Z
---

# Deep Research Agents: Evaluation, Training, and Search

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=nKUBrXFQBUM)

## TL;DR

Guest speaker Akari Asai covers deep research agents in three parts: evaluation, training, and search. Her main point is simple. Good tests come first, because a clear way to score answers also gives training data and a reward.

## Key Takeaways

1. A deep research agent plans, searches, checks the evidence, and searches again before it answers.
2. Short-answer tests score easily, but they do not test long research reports.
3. Rubrics score long answers well, yet expert rubrics cost a lot and model rubrics often err.
4. Mid-training, SFT, and RL build strong agents, and a little SFT helps RL a lot.
5. Search should use the agent's current reasoning, not just its final query.

## Detailed Notes

### What a deep research agent does [00:00-03:57]

One search can find an office number. Research questions need more, because no single page holds the full answer. The agent plans, calls a search tool, reads the results, and revises its plan. It repeats this loop until it has enough evidence, then writes a cited answer.

### Hard short-answer benchmarks [03:58-13:52]

Natural Questions mostly needs one Wikipedia page and a short answer. BrowseComp instead has more than 1,000 human-written questions. Its authors started from a known answer and joined five or six clue conditions into one question. Humans reached about 25%, and a trained deep research model reached about 50%. Longer context and up to 128 search calls helped a lot. BrowseComp-Plus fixes the corpus at about 100,000 documents for 830 questions. Expert tests cover finance and medicine.

### Scoring long answers and citations [13:53-24:01]

Many long answers can be good, so matching one reference works poorly. Similarity scores picked the expert's preferred answer only 57% to 62% of the time. OpenScholar asks experts for rubrics instead, and a language model checks each criterion. Model and expert judgments agreed about 79% of the time, near the 80% agreement between experts. But one rubric set can take a PhD expert almost an hour, and ResearchQA found errors in 15% of model-made rubrics. Citation tests check whether each cited page supports its claim.

### Training when answers can be checked [24:02-35:45]

Alibaba's Tongyi DeepResearch was the main example. It uses agentic mid-training, SFT on teacher trajectories, and then RL on the model's own attempts. To make tasks, some teams walk a knowledge graph and turn connected facts about one entity into a hard question. This copies BrowseComp's shape, so transfer stays uncertain. Search-R1 showed that GRPO with a checkable reward works here too. Long trajectories make RL slow, so teams run rollouts in parallel and cache tool results.

### RL with evolving rubrics [35:46-44:57]

A report needs coverage, relevance, true claims, and good citations. One right-or-wrong score cannot capture that. In Dr Tulu, search-grounded rubrics came first. During training, a model compared eight rollouts per question and added positive and negative rubric items. The agent matched much larger proprietary systems at far lower inference cost. Only 5% of the SFT data still gave about 10% better performance after 600 RL steps. Rubrics made without search helped much less.

### Better search, and the limits [44:58-01:12:21]

Contrastive training pulls relevant documents toward a query and pushes negatives away. But an agent knows more than its final query. Asai's group passed the current reasoning with the query and trained the retriever for that input. Their 4B model beat an 8B embedding model on BrowseComp-Plus and used fewer search calls. The full trajectory hurt, though, so the latest reasoning worked best. Asai closed by calling evaluation the biggest bottleneck. Tests still score only the report, not whether it helps someone decide or fix code. Teams must also block sites like Hugging Face, or agents retrieve the dataset itself.

## Notable Quotes

> "With careful training, even a small 8B language model can match or even exceed much bigger models in specialized agentic tasks." [40:39]

> "If we don't have good search, then even if we have a strong agent model, those models cannot identify a good set of documents." [45:36]

> "If we don't know how to evaluate or how to measure progress, then we cannot really optimize the model." [01:07:39]

## Concepts Introduced

- [[Deep Research Agent]] — an agent that plans and searches in a loop, then cites its answer
- [[Rubric-Based Evaluation]] — scoring against expert criteria, not one reference answer
- [[Citation Accuracy]] — whether a cited source supports the claim beside it
- [[Knowledge Graph Task Synthesis]] — building questions from connected facts about one entity
- [[Agentic Mid-Training]] — mixing agent trajectories into continued pretraining before SFT
- [[RL with Verifiable Rewards]] — RL where a known answer rewards each attempt
- [[Evolving Rubrics]] — rubric items that grow during training with the policy
- [[Contrastive Embedding Training]] — ranking relevant documents above negative ones
- [[Reasoning-Aware Retrieval]] — search that uses current reasoning with the query

## Connections to Other Lectures

Research needs tool use, long context, memory, and planning in one loop. This lecture extends SFT and RL basics with rubric rewards. Lectures 11 and 12 cover advanced RL and RL systems, and later trust lectures return to evidence.

## Open Questions

- How can we make good rubrics at scale without a costly proprietary model?
- Does BrowseComp-style training transfer to real research needs?
- How should we test whether a report helps the next task?
