---
type: Talk Notes
title: "Data Benchmarks: Where Everything's Made Up and the Points Don't Matter"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "158"
speaker: Grace Tang
speaker_org: Hex
session_type: talk
video: https://youtube.com/watch?v=fZzH0tUSs74
tags: [data-benchmarks, agent-evaluation, data-analytics-agents, text-to-sql, benchmark-realism, synthetic-environments, evals]
timestamp: 2026-08-13T00:00:00Z
---

# Data Benchmarks: Where Everything's Made Up and the Points Don't Matter

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Grace Tang (Hex)
**Video:** [YouTube](https://youtube.com/watch?v=fZzH0tUSs74)

## TL;DR
Grace Tang argues that data analytics is a uniquely poorly modeled field in frontier benchmarking: agents should be tested in environments with the same realism as their eventual deployments, and current public data benchmarks fail that bar badly. She contrasts strong frontier benchmarks — rebuilding a codebase from scratch with no internet, running a vending machine business scored on end profit, web search questions humans only solve ~30% of the time — with data benchmarks whose "realistic tasks" turn out to be multiple-choice financial-modeling exam questions and Kaggle puzzles (DS-Bench), English-to-WHERE-clause translation with poorly curated external knowledge (Spider 2), or questions so underspecified that a genuinely better analyst answer would be marked wrong (DABStep). Hex's response is **Shoreline**, a fully synthetic B2B SaaS company (Shoreline Commerce) that is deliberately messy — semantic pitfalls, migrations, incomplete documentation — where agents work realistic analytics tickets and are graded on their whole reasoning trace, tool efficiency, and the quality of the analytics itself. She closes on the unsolved half: evals remain suspended in a single moment in time, with no mechanism for analytics agents to learn from their mistakes.

## Key Takeaways
- Core thesis: **agents should be evaluated in environments as realistic as their eventual deployment** — and data is a uniquely poorly modeled field in frontier benchmarking.
- Good frontier benchmarks share two properties: they test real-world behavior we actually want from agents, and they are hard for agents *and* hard for people (the web-search set she cites is only ~**30% solvable by humans**).
- **DS-Bench** was used by OpenAI last year to claim an agent surpassed human performance by a significant margin on "realistic data tasks" — but its content is largely multiple-choice exam questions about financial modeling ("which Excel formula?", "write the SQL") plus public Kaggle projects including a Scrabble word puzzle.
- Text-to-SQL benchmarks like **Spider 2** aren't really testing analytics: the prompt English is highly prescriptive, reducing the job to mapping English onto WHERE clauses — an instruction-following/translation task — and the external knowledge supplied isn't carefully curated.
- **DABStep** questions look clean but are fundamentally underspecified: "what's the top country for fraud?" never says whether that means fraud *rate* or fraud *volume*, so the multiple-choice key can penalize the more complete answer a real analyst would produce.
- The recurring failure themes across data benchmarks: lack of realism, harsh grading, and grading that isn't grounded in reality.
- Hex's **Shoreline** benchmark is built on a fully synthetic B2B SaaS company, **Shoreline Commerce**, intentionally seeded with the semantic pitfalls of a real business — messiness, schema migrations, incomplete documentation.
- Shoreline tasks are **realistic analytics tickets**, and grading covers the entire train of thought, tool efficiency, and the substance of the analytics — not just a final answer string.
- Tang is explicit that Shoreline doesn't solve the problem ("Shoreline is completely made up, the points don't matter either"), and flags the remaining gap: evals are static snapshots with no path for agents to learn from their mistakes over time.

## Detailed Notes

### 00:02 — Framing: everything's made up and the points don't matter
Grace Tang does AI research at Hex, an AI data analytics platform, which means most of her time goes to making LLMs better at data analytics and data science — and therefore to evals and experimentation. Her recurring reaction to every new public data benchmark supplies the talk's title. The thesis is deliberately unoriginal and echoes other speakers: agents should be tested in environments with the same level of realism as their eventual deployments. Her specific claim is that data is a uniquely poorly modeled field in frontier benchmarking.

### 01:12 — What a real frontier benchmark looks like
She offers three exemplars of the genre: rebuilding a common codebase from scratch with no internet access and only documentation; running a vending machine business and simply evaluating profit at the end; and deceptively simple but challenging web search questions that humans only solve around 30% of the time. What these share is that they test real-world behavior we care about agents performing, and they are hard for agents and for people alike.

### 01:53 — DS-Bench: "surpassing humans" on what, exactly?
Last year OpenAI used DS-Bench to report that its agent surpassed human performance by a significant margin on realistic data tasks. Inspecting the tasks undercuts the claim: many are multiple-choice exam questions about financial modeling — literally "can you write the SQL," "which Excel formula should you use" — alongside a batch of public Kaggle projects including a Scrabble word puzzle. Her deadpan verdict is that practicing data analysts will tell you this is not what their day-to-day work looks like.

### 02:39 — Spider 2 and the text-to-SQL problem
Turning to the text-to-SQL family, her objection to Spider 2 is that it isn't testing analytics at all. The English in the prompts is very specific and prescriptive, so the agent is effectively mapping English onto WHERE clauses — a translation or instruction-following task rather than an analytical one. She adds that the external knowledge supplied with the benchmark isn't carefully curated either.

### 03:06 — DABStep and the underspecification trap
DABStep is a well-known set, and its questions look straightforward — a multiple-choice item like "what's the top country for fraud?" But pulling the underlying data reveals the question is fundamentally underspecified: it never states whether "top" means fraud rate or fraud volume. A real analyst would more likely produce a chart, and that output is arguably more complete and more correct than the answer the benchmark keys on.

### 03:33 — The emergent themes
Tang is careful not to dunk on the effort behind these benchmarks, which represent genuinely hard work. But nine recurring themes emerge across them, condensing to: the tasks aren't realistic, and the grading is harsh and not grounded in reality.

### 03:55 — Shoreline: a synthetic company as the environment
Hex's answer is Shoreline — which she immediately concedes is also completely made up, with points that also don't matter, and is not a claim to have solved the problem. It is built around **Shoreline Commerce**, a fully synthetic B2B SaaS company constructed to carry the semantic pitfalls a real business accumulates: it's messy, it has schema migrations, and its documentation is incomplete. Agents are given realistic tickets of the kind an analytics agent or a human analyst would actually receive, and evaluation covers the entire train of thinking, the tool efficiency, and the actual analytics performed rather than a single final answer.

### 04:40 — The unsolved half: evals frozen in time
Even with a realistic environment, she notes this is only half the problem. Evals remain suspended in a single moment in time, and the open question she leaves the audience with is how to let data analytics agents learn from their mistakes. She points to hex.tech for more and to Hex's careers page.

## Notable Quotes
- "We should be testing these agents in environments that have the same level of realism as their eventual deployments."
- "Data is a uniquely poorly modeled field in frontier benchmarking."
- "The problems are hard for agents, and they're hard for people as well."
- "Now Shoreline is completely made up. The points don't matter either. I'm not saying we figured it out, but it is pretty cool and we try and address some of these realism issues."

## Concepts Introduced
- [[Deployment-Realism Benchmarking]] — the principle that evaluation environments should match the realism of an agent's eventual deployment.
- [[Shoreline]] — Hex's data-analytics agent benchmark set in a synthetic, deliberately messy B2B SaaS company.
- [[Shoreline Commerce]] — the fully synthetic company providing Shoreline's data, migrations, semantic pitfalls and incomplete docs.
- [[Underspecified Benchmark Question]] — a question whose correct answer is ambiguous in the data, so the keyed answer can penalize better analysis.
- [[Text-to-SQL as Instruction Following]] — the critique that prescriptive text-to-SQL prompts test translation rather than analytics.
- [[Trajectory-Level Evaluation]] — grading an agent's whole reasoning trace, tool efficiency and analytical substance rather than only its final answer.
- [[Static Eval Snapshot]] — the limitation that benchmarks are frozen in time and give agents no way to learn from their mistakes.
