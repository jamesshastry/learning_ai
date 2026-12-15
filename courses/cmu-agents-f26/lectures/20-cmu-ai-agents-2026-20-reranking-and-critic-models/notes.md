---
type: Lecture Notes
title: "Reranking and Critic Models: Search over Trajectories"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "20"
video: https://youtube.com/watch?v=0ju3yJP47JM
tags: [search, reranking, critic-models, pass-at-k, self-consistency, harness-optimization]
timestamp: 2026-12-14T00:00:00Z
---

# Reranking and Critic Models: Search over Trajectories

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=0ju3yJP47JM)

## TL;DR

This lecture treats search as work over whole trajectories. You can sample many independent tries, pick among them with a verifier or critic, or refine a try using feedback. Pass at k shows what perfect selection could reach.

## Key Takeaways

1. Pass at k measures whether at least one of k tries succeeds, so it bounds selection.
2. More samples help only when tries differ, through temperature, prompts, personas, or training.
3. Reward models, generated tests, and agreement among samples can select without ground truth.
4. Refinement adds feedback in sequence, but bad judgments can flip right answers to wrong ones.
5. Sharing summaries across tries and optimizing the harness can beat breadth or depth alone.

## Detailed Notes

### Sampling many independent tries [00:00-04:42]

The simplest search method restarts from the same state many times. Parallel copies of the environment let the model batch action predictions, while sampling makes the branches differ. Temperature controls how sharp the token distribution is, and so how diverse the tries are. Many recent models fix temperature at 1.0, so you may need another source of diversity.

### Pass at k and coverage [04:43-13:09]

Pass at k asks whether at least one of k attempts passes, averaged over tasks. With one-try success probability p, it equals `1 - (1 - p)^k`. Even a 2% one-try rate can give high coverage with enough samples, if selection is perfect. That fits theorem proving with Lean. Elsewhere, pass at k mainly bounds selection. Coverage rises with more samples, verbalized sampling, varied prompts, and training that targets pass at k.

### Choosing with critics and agreement [13:10-23:32]

Without a checker, code systems can generate tests, as in CodeT, or use fuzzing. A reward model instead scores each candidate. SWE-Gym fine-tunes a model on labeled SWE-bench trajectories to predict success, and best of N returns its highest score. Self-consistency needs no critic: group candidates by answer or execution result, then pick the largest group. Selection quality dominates: a judge that accepts 95% of right answers and 10% of wrong ones can drop success from near 100% to 75%.

### Refining a single try [23:33-30:24]

Refinement generates a trajectory, gets feedback on the whole result, and tries again. This axis is sequential, so it costs wall-clock time that parallel sampling avoids. Reflexion pairs an evaluator score with natural-language reflection, while self-debugging and self-refine use test results or the agent itself as judge. Two errors compound here, since judgments may be wrong and models may use feedback badly. Test each part with oracle inputs.

### Sharing information across tries [30:25-41:22]

Parallel distill-refine summarizes what looks good or bad across many solutions, then uses that summary as context for new attempts. A coding case study applies this to long trajectories through structured summaries of discoveries and approach. Recursive tournament voting compares summaries in rounds, with majority votes over sampled judgments. The system cuts 16 trajectories to four, merges their summaries, and samples 16 more. On 100 SWE-bench tasks, single-rollout reflection moved scores only from 69.8 to 70.8, while tournament selection did best at huge inference cost.

### Optimizing the harness [41:23-46:54]

Harness optimization keeps the model fixed and searches over the code that turns it into an agent. Meta-harness stores all prior code, scores, and traces in a file system. A coding agent reads those logs and proposes edits, and the system evaluates each new harness on fixed tasks. The proposer may even ignore scores. Whale alternates harness optimization with rejection sampling fine-tuning, and joint optimization beat either side alone across a few datasets.

## Notable Quotes

> “If this is too low, then you need to improve diversity before improving your selection method.” [09:21]

> “When you're trying to improve a system like this, break it down into its parts and measure the performance of each part if you can.” [29:16]

## Concepts Introduced

- [[Test-Time Scaling]] — spending more inference compute to get better answers
- [[Pass at k]] — whether at least one of k attempts succeeds
- [[Reward Model]] — a model that scores a candidate solution or trajectory
- [[Best of N]] — returning the candidate with the highest critic score
- [[Self-Consistency]] — grouping sampled answers and picking the largest group
- [[Trajectory Refinement]] — revising a whole attempt using feedback
- [[Parallel Distill-Refine]] — merging many attempts into a summary for new attempts
- [[Recursive Tournament Voting]] — comparing summaries in rounds to keep the best
- [[Harness Optimization]] — searching over agent code

## Connections to Other Lectures

Lecture 09 showed why pass at k limits reinforcement learning, since the policy must sample successes before learning from them. Critic models extend reward design from lectures 11 and 12, and the interaction-trained critics in lecture 19. Coding benchmarks from lecture 06 supply the tests and trajectories. Lecture 21 moves search inside a trajectory, and lecture 22 covers trust.

## Open Questions

- How should you split a budget between parallel samples and sequential refinement?
- When do extra refinement rounds stop paying, given that most papers stop at two?
- How can harness search use structure without losing the freedom that makes it work?
