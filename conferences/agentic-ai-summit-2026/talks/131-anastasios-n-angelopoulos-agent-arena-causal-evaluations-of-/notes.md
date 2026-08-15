---
type: Talk Notes
title: "Agent Arena: Causal Evaluations of Agents in the Real World"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "131"
speaker: Anastasios N. Angelopoulos
speaker_org: Arena
session_type: talk
video: https://youtube.com/watch?v=UNO6vGvWEzc
tags: [agent-evaluation, causal-inference, leaderboards, human-preference, benchmark-overfitting, ab-testing, trace-mining, llm-agents]
timestamp: 2026-08-13T00:00:00Z
---

# Agent Arena: Causal Evaluations of Agents in the Real World

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Anastasios N. Angelopoulos (Arena)
**Video:** [YouTube](https://youtube.com/watch?v=UNO6vGvWEzc)

## TL;DR
Arena — which began as a Berkeley student project with Michael Jordan, Jitendra Malik, and Ion Stoica and is now a company — argues that static benchmarks are both overfittable and distributionally mismatched to production, so the only judge that matters is reality. The newly released Agent Arena (about seven weeks old at the time of the talk) puts real users on real agentic tasks at arena.ai and harvests two data types: pairwise preference battles and "trace mining" of long multi-turn agentic conversations. Because the user never sees which model they get, Arena can randomize the agent's subcomponents — orchestrator model, tools — and treat them as *treatments*, running a large multifactor A/B test and reporting **causal treatment effects** rather than raw scores. Roughly 25 mined signals (confirmed task completion, praise-vs-complaint, hallucination rate, steerability, bash error recovery) are combined by weighted average into a single leaderboard, with confidence intervals from limit theorems, and can be sliced by cost per task or latency. The underlying business logic is the "fundamental principle of arena": giving feedback must return value to the user, which is what makes millions of free, high-intent labels possible.

## Key Takeaways
- Arena's evaluation philosophy: static benchmarks can be overfit and suffer distribution shift from production; "there's only one judge that matters and that's reality," measuring post-deployment impact that can't be gamed.
- The **fundamental principle of arena**: the act of providing feedback must give value back to the user. In battle mode, voting for the preferred response means you continue the chat with it — so users are incentivized to vote their true preference rather than corrupt their own context.
- Two data types feed the benchmarks: pairwise preference votes, and **trace mining** of one-prompt/one-response multi-turn threads that run over days and weeks.
- Scale: ~35 million monthly visitors, top-10 among startups founded since 2020 by raw users — bigger than xAI, Hugging Face, Manus, and GenSpark. 28% of usage is software, ~17% sciences, 12% finance, 10% math, 6% legal, 6% medicine.
- That volume amounts to "the equivalent of like a thousand SWE-benches every week" of real-world coding data usable for evaluation.
- Example trace: an 84-turn conversation in Persian over many days with 600+ tool calls, in which a user architected a RAG "financial brain" that ingests, cleans, chunks, and embeds finance articles, ending with an architecture flowchart and a passing 160-test suite.
- Because the model identity is hidden from the user, Arena can **intervene** by randomizing it — treating the orchestrator or the tool set as a treatment and estimating the treatment effect of, e.g., Fable as orchestrator versus a randomized average of the alternatives.
- The default leaderboard at arena.ai/leaderboard is treatment-effect based: a large multifactor A/B experiment across the agent's subcomponents, with confidence intervals from limit theorems and results relative to a gray baseline line.
- ~25 signals are mined (confirmed successes, praise vs. complaint, hallucination rates verified by stripping factual claims and re-checking them with search models, steerability, bash error recovery) and aggregated into one leaderboard by weighted average — a specific benefit of the causal methodology.
- Unlike saturated static benchmarks where "models are not making errors at all because they've all overfit to them," organic real-world traces still surface abundant error signal.

## Detailed Notes

### 00:00 — Origins: from student project to evaluation company
Angelopoulos opens by noting Arena started as a Berkeley student project while he was a PhD student working with Michael Jordan and Jitendra Malik, in collaboration with Ion Stoica (the first CEO of Databricks and also a Berkeley professor). All of the model labs began competing on the platform, and it grew into a company. The talk's subject is the new Agent Arena, released about seven weeks earlier, which has drawn millions of users to arena.ai and lets the team extract organic signals of real utility on agentic tasks.

### 00:58 — Why reality is the benchmark
Arena is positioned as "the evaluation company." The stated flaws of static benchmarks are twofold: they can be overfit, and there is a distribution shift between what you can collect a dataset for and what actually happens in production. Arena's counter-philosophy is that reality is the source of objective truth — a measurement of post-deployment impact that resists gaming, because doing well requires actually completing real people's jobs.

### 01:52 — Two data types: pairwise preference and trace mining
The first data type is the familiar pairwise preference battle: one prompt, two responses, the user votes. Angelopoulos digresses to the fundamental principle underlying the whole flywheel — feedback must give value back to the user — which is why millions of data points arrive without paying annotators, and why votes are truthful (the winning response is the one you keep chatting with). The second, less well-known type is trace mining: single-response threads that stretch to dozens of turns over days and weeks. His example is an 84-turn Persian conversation with 600+ tool calls in which a user built a RAG financial pipeline with a passing 160-test suite. From such traces the team mines task-completion signals, explicit button-click success labels, hallucination rates, steerability, error rates, user frustration, praise, and negativity — all via automated pipelines.

### 04:02 — Scale of the flywheel
By visits, Arena is top-10 among startups founded since 2020 — larger than xAI, Hugging Face, Manus, and GenSpark — with 35 million monthly visitors, 28% of them doing software work. Angelopoulos frames this as roughly a thousand SWE-benches per week of real-world coding data. The domain mix is 28% software, ~17% sciences, 12% finance, 10% math, 6% legal, and 6% medicine, all running agentic cross-provider workflows.

### 05:06 — Agent Arena demo and feedback capture
A demo shows a user asking the agent to download Google's Q1 2026 earnings call transcript and build a PowerPoint. Arena spawns a computer for the agent, which searches the web, downloads the report into its workspace, and uses bash to produce the deck; the user can scroll it, then asks to convert it into a Google-branded website, which the agent again builds with bash. At the end the user can click "yes, my task was successful." Every message the user sends is a feedback opportunity — including angry messages, which Angelopoulos calls very high-intent signal. He adds an aside on cost: thanking a model after a 20-turn conversation resubmits the whole context and can cost real money.

### 06:54 — From Bradley–Terry to causal inference
Historically Arena is known for the Bradley–Terry / Elo mechanism it brought into this space — an old statistical methodology repurposed for AI. With agentic threads there are no pairwise battles, so the team brings in another tried-and-true tool: causal inference. Because the user never sees the model, Arena can intervene on the system by randomizing it. The orchestrator model or the tool set becomes a *treatment*, and the question becomes the treatment effect of one orchestrator against a baseline that is a randomized average of the others.

### 08:00 — Treatment-effect leaderboards and mined signals
The default leaderboard at arena.ai/leaderboard is the agent leaderboard, built as a large multifactor A/B test over the agent's subcomponents. It compiles several signals: explicit task completion; praise versus complaint (fraction of positive vs. negative user feedback); hallucination rate, computed by stripping every factual claim and dispatching search models to verify or falsify it; steerability, i.e. whether the model lands the fix after a complaint or the user keeps struggling with the same request; and bash recovery, i.e. whether the model makes errors and whether it recovers from them. Angelopoulos stresses that saturated static benchmarks show almost no errors because models have overfit them, whereas real use cases tell a very different story. Effects can also be broken out by cost per task and latency.

### 09:38 — Aggregation and current standings
Millions of agentic traces arrive weekly, carrying implicit, explicit, and environment signals, which become signal-by-signal leaderboards — for example the causal-effect leaderboard for confirmed successes, with confidence intervals derived from limit theorems and effects measured against a central gray baseline. About 25 such signals are then aggregated into a single leaderboard by weighted average, a combination made coherent by the causal methodology. As of a few weeks before the talk, Fable led the agent arena, with Kimi close behind.

### 10:51 — Close and recruiting
He closes by inviting anyone interested in the intersection of deep mathematical statistics, causal inference, estimation theory, and AI evaluation to reach out — via X or by emailing the Arena hiring address.

## Notable Quotes
- "Our uh philosophy on evaluations is that there's only one judge that matters and that's reality."
- "The fundamental principle of arena is that the act of providing feedback should give value back to the user."
- "We have the equivalent of like a thousand SWE benches every week of like real world coding you know data that we can use for evaluation on this platform."
- "If you go look at any benchmark models are not making errors at all because they've all overfit to them but here in reality you go to like somebody's actual real use case ... it's a very different story."

## Concepts Introduced
- [[Agent Arena]] — Arena's agentic evaluation product, where users run real computer-using agent tasks and their organic behavior becomes evaluation data.
- [[Fundamental Principle of Arena]] — the design rule that providing feedback must itself return value to the user, making truthful, unpaid, high-volume labeling possible.
- [[Trace Mining]] — extracting evaluation signals from long multi-turn agentic conversations rather than from single-turn battles.
- [[Causal Treatment-Effect Leaderboard]] — a leaderboard built by randomizing agent subcomponents and estimating each one's causal effect against a baseline.
- [[Randomized Model Intervention]] — hiding model identity from the user so the platform can randomize it, converting observational logs into a multifactor A/B experiment.
- [[Organic Evaluation Signals]] — the ~25 mined metrics (confirmed success, praise vs. complaint, hallucination rate, steerability, bash recovery) aggregated by weighted average.
- [[Static Benchmark Overfitting]] — the failure mode where models saturate fixed benchmarks and stop showing errors that persist in real deployment.
