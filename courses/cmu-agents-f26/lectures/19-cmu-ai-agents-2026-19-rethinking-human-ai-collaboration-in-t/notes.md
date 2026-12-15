---
type: Lecture Notes
title: "Rethinking Human-AI Collaboration in the Agentic Era"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "19"
video: https://youtube.com/watch?v=BpIVqnbSwuM
tags: [human-agent-interaction, proactive-assistance, user-studies, coding-agents, comprehension]
timestamp: 2026-12-14T00:00:00Z
---

# Rethinking Human-AI Collaboration in the Agentic Era

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=BpIVqnbSwuM)

## TL;DR

Guest speaker Valerie Chen argues that a good agent does not just finish tasks on its own. It should check unclear goals at the right time and help the user understand the result.

## Key Takeaways

1. Agent work moves back and forth between user and agent, so each handoff needs its own design.
2. Guidelines from 1999 and 2019 still fit agents, above all on unclear goals, timing, and wrong guesses.
3. Interaction traces hold useful feedback even without user ratings, and they can improve harnesses and models.
4. Agents help people finish more coding tasks, but users may understand the resulting code less well.
5. Sustained practice with agents can build real skills, including better review and editing.

## Detailed Notes

### What good collaboration means [00:00-08:09]

Chen starts with a data science agent that completes a coffee-shop analysis, only for the user to find assumptions it should have checked first. A better agent does early analysis, asks the user to check easy facts, and then continues. Before agents, users drove the work and called a model for one clear prediction. Now users and agents take turns, with handoffs and feedback in between.

### Old guidelines still apply [08:10-18:33]

Mixed-initiative interaction dates to Eric Horvitz's 1999 work on when each side should contribute what it does best. Amershi and others refined these guidelines with Microsoft product teams in 2019. In a class poll, 76% chose uncertainty in user goals as a top need, and 55% chose retaining recent interactions. Agents add pressure, since users must state goals, monitor progress, and check outcomes.

### Proactive help and timing [18:34-28:23]

A proactive agent uses context to decide when to speak and what to show. Chen's theory of mind agent checks unclear instructions against a user profile and prior sessions, then refines the prompt. Sleep-time updates revise the profile after new conversations. Developers accepted these rewrites more often when requests were underspecified but relevant context existed. A five-day JetBrains study also found more engagement with suggestions at code review than during active coding.

### Learning from user interactions [28:24-41:15]

Comparing two agents requires users to complete whole tasks with both. Chen's framework extracts features such as message counts, test failures, and sentiment from trajectories. A small model predicts user ratings better than an LLM judge that sees the whole trajectory. Prediction-powered inference cuts confidence intervals by up to 40% on OpenHands data. Changing the model shifted ratings by 6 to 8%, while cutting stored memory by about a third had no clear effect.

### More output, less understanding [41:16-53:33]

Agents let people finish more coding tasks with less effort, but understanding the work is the weak point. Students who built websites with an agent scored lower on personalized comprehension questions than students limited to a chatbot. They also extended it less well, once starting quality was counted. Related work found that agents did worse when building on agent-written code, partly because unneeded checks and error handling confused later tasks.

### Building skills over a month [53:34-01:02:29]

A month-long study gave computer science students Codex or Claude Code for forward deployed engineer tasks, with no formal teaching. Students gathered customer requirements, built prototypes, and presented their work. Both groups improved, with a larger gain for Claude Code in this study. Over four weeks, students delegated more, reviewed AI output more, and edited it more.

### Questions on timing and oversight [01:02:40-01:15:04]

Questions focused on testing the right moment to intervene, since offline ground truth rarely exists. Options include pilot studies, labeled replays of trajectories, and tests of different timing rules. Results should also be read against who took part, since experience varies. User profiles raise a further issue: as people and models change, stored preferences may need a sliding window.

## Notable Quotes

> “We don't want just to build agents that do all this analysis end to end, only to realize some of this is not very useful.” [03:18]

> “When we're actually delegating more work to agents, it's really important to measure and understand this impact on user understanding.” [01:01:28]

## Concepts Introduced

- [[Mixed-Initiative Interaction]] — each side contributes what it does best, at the right time
- [[Proactive Assistance]] — using context to decide when and what to show
- [[Theory of Mind Agent]] — a component that models the user and clarifies unclear goals
- [[Sleep-Time Memory Update]] — revising stored preferences after new conversations
- [[Prediction-Powered Inference]] — combining labeled data with predictions on unlabeled data
- [[Critic Model]] — a model that predicts whether agent work will succeed
- [[User Comprehension]] — how well users understand agent-produced work
- [[Agent Upskilling]] — building work skills through sustained practice with agents

## Connections to Other Lectures

Lecture 04's memory supports these user profiles, and lecture 15 covers the system side of handoffs. The OpenHands study builds on lecture 14, and the coding results extend lectures 06 and 17. Lecture 18 studied agents with agents; this lecture adds the human side, and lecture 20 develops critic models.

## Open Questions

- How can we test whether an agent intervened at the right moment?
- What interfaces help people verify code that they cannot fully understand?
- How quickly should user profiles forget old behavior as people and models change?
