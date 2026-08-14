---
type: Talk Notes
title: "Off the Shelf AI Hit a Wall. Here's What HubSpot Did to Solve It."
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "33"
speaker: Duncan Lennox
speaker_org: HubSpot
track: plenary
session_type: talk
video: https://youtube.com/watch?v=DrYXo82aD0E
tags: [agent-harness, enterprise-ai-adoption, context-engineering, model-routing, evals, mcp, developer-productivity, go-to-market]
timestamp: 2026-08-13T00:00:00Z
---

# Off the Shelf AI Hit a Wall. Here's What HubSpot Did to Solve It.

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Duncan Lennox (HubSpot)
**Video:** [YouTube](https://youtube.com/watch?v=DrYXo82aD0E)

## TL;DR
HubSpot spent three years discovering that off-the-shelf coding copilots break down at enterprise scale — roughly a million builds a day across 10,000+ microservices — because frontier models understand coding in general but know nothing about a company's decade of bespoke tooling, conventions, and business. Duncan Lennox distills the response into three lessons: build flexible infrastructure (an agent harness/abstraction layer with sandboxed execution, evals, and model swapping) before you build features; invest in comprehensive and *trustworthy* context, since bad or over-stuffed context causes an overfitting-like failure mode rather than just context-window overflow; and meet customers where they are rather than defending your own UI. The internal metrics tell the arc: ~80% engineer adoption and ~51% velocity gain in 2023, 96% adoption and 60% velocity in early 2025, and 100% adoption today with a 73% increase in lines of code and a 90% reduction in time-to-first-feedback on PRs — with reliability flat and then rising, not degrading. The unexpected payoff is that the internal build-with-AI learnings transferred almost directly into what HubSpot ships to its 300,000+ customers, including the same quality/latency/cost tradeoff framing applied per-agent across hundreds of go-to-market tasks.

## Key Takeaways
- Off-the-shelf 2023-era copilots failed at HubSpot's scale (~1M builds/day, 10,000+ microservices) primarily because models knew coding generally but not HubSpot's decade of custom tools and tool chains; HubSpot chose to build rather than wait for vendors to catch up.
- Early MCP integrations plus a containerized "agent execution platform" (sandboxes running fully automated test loops with no human in the loop) made adoption lightweight for engineers and defensible on security and reliability grounds.
- Adoption was never mandated. The main blocker was engineers' fear of reliability regressions, and the unlock was *data*: showing reliability stayed neutral, and today reliability actually increases with agentic coding.
- Adoption/velocity progression: ~80% adoption and ~51% composite productivity gain (2023) → 96% adoption and 60% velocity (early 2025) → 100% of engineers using agentic coding today, with a 73% increase in lines of code and a 90% reduction in time to first feedback on PRs.
- HubSpot deliberately avoids over-rotating on any single metric like PRs or lines of code; the velocity number is a composite.
- No single vendor or model family suffices — model capability is "jagged," so an abstraction layer that swaps models under the hood and runs evals, A/B tests, and regression comparisons is essential. Feature teams write evals without touching the plumbing.
- Model selection is optimized against quality, latency, and cost *in that priority order*, and each of the hundreds of go-to-market agent tasks has a different balance (bulk low-stakes work optimizes cost; anything touching a customer's customer is high-stakes).
- Context is harder than context windows: beyond drift and limits there's an overfitting problem where too much low-specificity context degrades results. Getting context right became a platform capability and a learned skill.
- Concrete context payoff: a post-demo sales-outreach email agent went, in about six months, from reps editing it ~2/3 of the time to reps sending it unedited ~2/3 of the time.
- As a SaaS vendor, HubSpot abandoned the instinct to keep customers inside its own UI and integrated deeply into Claude, Gemini, and ChatGPT at full parity with its web/mobile UIs and its Breeze assistant.

## Detailed Notes

### 00:02 — Framing: three years of AI at HubSpot, inside and out
Lennox opens by positioning the talk as a journey report rather than a product pitch: three years of leveraging AI both in what HubSpot builds for customers and in how they build it, including the walls they hit. HubSpot just marked its 20th anniversary and builds a go-to-market platform — marketing, sales, and service software — for largely small and medium businesses plus enterprises. Over 300,000 businesses in ~140 countries and dozens of industries depend on it, which gives HubSpot visibility into how companies of very different scales and regions are actually adopting AI.

### 01:02 — The customer question: "how do I *actually* transform with AI?"
The dominant question from customers over the past couple of years contains one load-bearing word: *actually*. Not pilots, not playing around — real value delivered at scale. HubSpot's own finding is that tools and tool chains are only a starting point; approach matters more. The unexpected twist is that the learnings from figuring out how to build differently with AI turned out to apply directly to what they needed to build for customers.

### 01:53 — Hitting the wall in 2023
HubSpot moved past code assist into early copilots in 2023 and found that off-the-shelf systems could not operate at their scale: roughly a million builds a day across more than 10,000 microservices at the time, and more now. The models understood coding problems in general but not HubSpot's business or working conventions. Facing a choice between waiting for tooling vendors to catch up or diving in, HubSpot chose to solve it themselves. Three lessons came out of that: flexible infrastructure, complete and trustworthy context, and meeting customers where they are.

### 02:49 — Lesson 1: flexible infrastructure, MCP, and the agent harness
The copilots didn't understand HubSpot's decade of custom tools and tool chains — unsurprising, since models train on public data. HubSpot built MCP integrations in the very early days of MCP to inject environment knowledge directly into the copilots. They also built what would now be called an agent execution platform or agent harness: a containerized approach for spinning up sandboxes where test loops run fully automatically with no human intervention, which was both lightweight for engineers and safe from reliability and security standpoints.

### 03:52 — Adoption by persuasion, not mandate
HubSpot never mandated AI use. The goal was to take engineers on the journey and let them adopt voluntarily. The dominant blocker was reliability anxiety: HubSpot's platform is mission-critical for customers' go-to-market teams, and engineers feared AI-generated code would degrade it. The counter was data from early copilot usage showing reliability stayed neutral despite AI-generated code — and, jumping ahead, reliability today is actually increasing under agentic coding. Those early wins produced ~80% adoption across thousands of engineers and a ~51% composite productivity/velocity improvement, deliberately measured as a mix of signals rather than a single metric like PR count or lines of code.

### 05:24 — Model diversity, evals, and the quality/latency/cost triad
Building the internal infrastructure surfaced a lesson that transferred to the customer product: you can't depend on a single vendor or model family. Models improve constantly ("a bit of a horse race") but are jagged across capability areas, so different models, model sizes, and vendors win for different jobs. HubSpot was early to needing systematic evals and A/B tests across models, and frames selection as quality, latency, and cost in that priority order, because each of the hundreds of go-to-market agent tasks has a different profile — some are bulk, low-stakes work where cost optimization matters early even though the quality bar stays high, while others are high-stakes, notably anything where HubSpot's platform acts on a customer's own customer.

### 06:48 — The abstraction layer and why foundations come first
The resulting abstraction layer — today's agent harness, far more sophisticated in 2026 than in 2023 — lets HubSpot swap models under the hood and run evals, regression tests, and comparisons. Crucially it frees feature teams from the plumbing: they author evals, run them across models, and swap models with no regressions without touching infrastructure. Lennox's prescription is "shared foundation, do that first, not last," which cuts against the lean/MVP instinct to standardize on one stack; the up-front investment in harnesses buys control over your destiny, eval-driven model swapping, and the ability to change how an agentic loop runs. He notes it's much easier today, naming Fireworks as doing strong work in the space.

### 08:16 — Lesson 2: comprehensive and trustworthy context
Moving to autonomous coding agents required the agents to understand HubSpot's codebase, conventions, and environment — and here they had to go beyond even MCP so agents could fully understand the build chain. Much of the effort in extracting more effectiveness from frontier models was backfilling that context. Context is hard for reasons beyond window limits and drift: there's effectively an overfitting problem where dumping in too much context of poor quality or poor specificity for the task degrades results. Getting this right became both a skill worth building and a valuable platform capability. Internally it moved the numbers to 96% of engineers using AI and a 60% velocity improvement by early 2025.

### 09:41 — Context in the product: the outreach-email agent
Applied to customers, the same principle governs the many agents across the go-to-market journey — prospecting agents, customer support agents — where delivering the right context at the right time drives better quality, performance, and cost simultaneously. The illustrative result: an agent that drafts a follow-up outreach email after a sales demo went, over roughly six months, from sales reps editing it about two-thirds of the time to reps sending it with no edits about two-thirds of the time. The summarizing line is that AI knows a lot about the world but you need a platform that knows *your* world — most of that data exists only inside your business and therefore never appeared in the models.

### 10:38 — Lesson 3: shared platform, compounding, and meeting customers where they are
Internally, meeting people where they are meant shared tools, shared primitives, and a shared platform, so that every agent anyone builds improves all agents by contributing to the shared context and the platform itself. That produced 100% of engineers using agentic coding to build at HubSpot, a 73% increase in lines of code, and a 90% reduction in time to first feedback on PRs — velocity rising while quality and customer-facing reliability also rose. Externally, HubSpot let go of the classic SaaS instinct to keep customers inside its own UI, instead integrating deeply into Claude, Gemini, and ChatGPT so customers get the full agent platform and context wherever they work, at full parity with the web/mobile UIs and the Breeze assistant. The closing argument: without the foundational pieces adoption plateaus, but once they're in place you get compound interest that pays off both in how teams build and in what gets delivered to customers.

## Notable Quotes
- "AI knows a lot about the world, but you need a platform that knows your world at the end of the day, your business."
- "It's not a matter of just hitting a context window limit or dealing with context drift. It's also the fact that there's effectively an overfitting problem."
- "Every agent anybody builds makes all agents better because it contributes to the overall context and the actual agent platform itself."
- "As a SaaS vendor, historically, you'd thought about how do you keep customers inside of our UI, but we actually let go of that entirely."

## Concepts Introduced
- [[Agent Harness]] — An in-house abstraction and execution layer that runs agentic loops, sandboxes test execution, and lets models be swapped under the hood without feature-team involvement.
- [[Context Overfitting]] — The failure mode where too much low-specificity context degrades agent output quality, distinct from context-window limits or drift.
- [[Quality-Latency-Cost Tradeoff]] — HubSpot's per-task model-selection framework, prioritized in that order, tuned separately for each agent task's stakes.
- [[Model Portability]] — Designing systems so no single vendor or model family is load-bearing, given jagged and rapidly shifting model capability.
- [[Meeting Customers Where They Are]] — Delivering platform intelligence inside third-party assistants (Claude, Gemini, ChatGPT) at parity with the vendor's own UI instead of defending UI lock-in.
- [[Shared Agent Platform]] — Common tools, primitives, and context such that each new agent built improves every other agent, producing compounding returns.
