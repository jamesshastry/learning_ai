---
type: Lecture Notes
title: "Agents for Coding and Software Development"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "06"
video: https://youtube.com/watch?v=1BWeH1oOM7k
tags: [coding-agents, code-models, swe-bench, execution-evaluation, reinforcement-learning]
timestamp: 2026-09-27T00:00:00Z
---

# Agents for Coding and Software Development

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=1BWeH1oOM7k)

## TL;DR

Graham Neubig traces coding agents from code-model pretraining through repository-scale localize–edit–verify loops. Strong performance depends on code-aware data and objectives, executable environments and tests, effective repository navigation and editing tools, and training across realistic tasks and multiple harnesses—not merely generating plausible code.

## Key Takeaways

1. Code models learn syntax, APIs, editing, and reasoning from carefully cleaned mixtures of code, prose, math, diffs, diagnostics, and execution traces.
2. Fill-in-the-middle training matters because software changes depend on both the prefix and suffix around an edit.
3. Execution-based evaluation accepts diverse correct solutions, but its reliability is bounded by test quality and environment reproducibility.
4. Repository agents repeatedly localize relevant code, edit minimally, and verify requested behavior plus regressions.
5. SWE-bench-style tasks, synthetic bug injection, and multi-harness rollouts turn software repositories into scalable SFT and RL environments.

## Detailed Notes

### Training models that write code [00:00-21:59]

A coding agent combines a prompt, tools, and an LLM. Pretraining mixtures should retain indentation, file boundaries, APIs, and text–code relationships while removing generated dumps, broken encodings, forks, vendored copies, and low-value repetition. Code-aware tokenization must preserve whitespace and common identifier structure. Mid-training increases code exposure and context length without erasing general text and math capabilities.

### Infilling and software-oriented supervision [22:00-31:59]

Ordinary left-to-right completion cannot use code after an edit site. Fill-in-the-middle objectives rearrange prefix, suffix, and masked spans so the model learns to condition on both sides, enabling type completion, multi-line edits, renaming, and comment generation. Commit diffs, compiler diagnostics, failing tests, and execution traces provide further supervision about how programs change and behave.

### Evaluating generated programs [32:00-45:59]

Exact match and text-overlap metrics penalize valid alternative implementations; structural and learned metrics improve somewhat but still do not establish behavior. Running code against tests directly measures functional correctness and supports pass@k across multiple samples. The weakness moves into the verifier: incomplete tests admit wrong programs, flaky or contaminated environments reject correct ones, and non-functional requirements such as speed or readability need additional checks.

### The repository agent loop [46:00-58:59]

Repository repair is an iterative localize–edit–verify process. Agents begin from symptoms, search for definitions and usages, trace dependencies, make a focused patch, and run targeted and regression tests. Agentless shows an alternative fixed workflow that predicts files, symbols, and lines before editing. Tool design matters: a shell is flexible, while whole-file writes, search/replace tools, unified diffs, or operation patches provide different precision and error profiles.

### Executable tasks for evaluation and training [59:00-01:09:59]

SWE-bench reconstructs a repository before a real issue's pull request and checks both fail-to-pass tests and preserved pass-to-pass behavior. Similar environments support multi-step RL over search, editing, testing, and completion actions. Real pull requests are expensive data, so SWE-smith mutates working code and retains changes that produce meaningful new failures. Cross-language and multi-harness training reduce overfitting to one repository shape or interaction protocol.

### Beyond backend repair [01:10:00-01:18:48]

Frontend work combines code changes with browser-based behavioral and visual verification. Broader software engineering includes localization, app creation, library implementation, maintenance, test generation, and CI repair, each with different artifacts, verifiers, and horizons. Code world models predict execution outcomes or next states to guide search, but their benefit must be measured against prediction errors, latency, tokens, and the cost of simply running the real program.

## Notable Quotes

> “Today I’ll be talking about agents for coding and software development.” [00:00]

> “This can accept different correct implementations.” [35:01]

> “You can either write a whole file or you can search and replace within the file.” [55:03]

## Concepts Introduced

- [[Code Model Mid-Training]] — continued language-model training with more code and longer software context
- [[Fill-in-the-Middle]] — predicting a missing code span from both prefix and suffix
- [[Execution-Based Code Evaluation]] — running candidate code against behavioral checks
- [[Pass@k]] — probability that at least one of multiple sampled programs passes all tests
- [[Localize-Edit-Verify Loop]] — repository repair cycle of finding the cause, patching, and testing
- [[SWE-bench]] — executable issue-resolution benchmark reconstructed from repositories and pull requests
- [[Synthetic Bug Injection]] — creating training tasks by mutating correct code and preserving resulting failures
- [[Code World Model]] — a learned predictor of program execution or environment transitions

## Connections to Other Lectures

Lecture 02 supplies code and patch tools; Lecture 05 explains fixed workflows and adaptive replanning. Lectures 08 and 09 provide the SFT and RL machinery used to train on demonstrations and execution rewards. Computer-use agents add browser interaction for frontend validation.

## Open Questions

- How can tests be made strong enough to serve as trustworthy training rewards?
- Which editing protocol transfers best across models, languages, and harnesses?
- When is predicting program behavior cheaper or safer than executing it?
