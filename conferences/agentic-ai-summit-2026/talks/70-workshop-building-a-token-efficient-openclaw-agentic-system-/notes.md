---
type: Talk Notes
title: "Workshop: Building a Token Efficient OpenClaw Agentic System"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "70"
speaker: Maddie, Satia
speaker_org: AMD
track: nexus
session_type: workshop
video: https://youtube.com/watch?v=RSgcICxbkZ0
tags: [model-routing, kv-cache, mixture-of-models, local-inference, openclaw, amd, semantic-routing, cost-efficiency]
timestamp: 2026-08-13T00:00:00Z
---

# Workshop: Building a Token Efficient OpenClaw Agentic System

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Maddie, Satia (AMD)
**Video:** [YouTube](https://youtube.com/watch?v=RSgcICxbkZ0)

## TL;DR
AMD argues the unit of work for agentic AI has shifted from tokens per second to
cost and time per finished task: chat is bounded (prompt in, answer out) while an
agent loop may run for seconds or hours, which breaks budgeting, hardware
assumptions, and scorecards alike. The first half shows how AMD attacked this as a
caching problem at three layers during its day-zero enablement of Moonshot AI's
Kimi K3 — model-level (Kimi Delta Attention shrinking KV cache), GPU-serving-level
(tiered HBM/DRAM/SSD/pooled cache, p99 TTFT 17.3s → 5.4s), and CPU-level (cached
tokenization at 0.09 ms vs 1.7 s recompute) — and makes the point that a *lower*
cache hit rate can still mean a better user experience, so hit rate is the wrong
headline metric. The second half is a hands-on workshop applying the same "don't
compute what you don't need to" theme at the application layer: routing between a
local model on an AMD Ryzen AI box and a cloud frontier model, via four escalating
mechanisms in OpenClaw (manual `/model`, dedicated per-model agents with distinct
permissions, rule-based escalation in an agent's `soul.md`, and Lemonade's built-in
semantic/LLM-classifier router). The through-line is that cost, quality, and
privacy are all served by keeping cheap or sensitive tokens off the frontier model.

## Key Takeaways
- The measure of work is moving from tokens per second to cost and time per
  successful run; two users of the same service can differ 10–100x in compute cost
  because one task loops through agents for hours. AMD's own team blew through a
  full year's compute budget within a few weeks.
- Agentic context growth makes serving memory-bound rather than FLOP-bound, so the
  whole system — not just the GPU — has to be optimized.
- Kimi K3 uses Kimi Delta Attention (KDA) — linear attention with recurrent layers
  — in 69 of its 93 layers, giving a fixed token cost for those layers; on an AMD
  MI355 node (8 GPUs × 288 GB) the KV cache measured about 15.5 GB.
- Tiered caching across HBM → CPU DRAM → SSD → pooled memory exploits agent idle
  time (waiting on tool calls) to keep prefixes warm; p99 time to first token fell
  from 17.3 s to 5.4 s, a 3.2x improvement.
- CPU-side tokenization caching — only tokenizing what's new — gives a flat 0.09 ms
  versus 1.7 s to recompute the whole prompt.
- Cache hit rate is a misleading scorecard: an experiment that dropped hit rate from
  88.5% to 87.5% still delivered ~3x better time to first token and a better user
  experience.
- Mixture-of-models routing has academic precedent: FrugalGPT (2023) cascaded a
  small model with a judge and reported ~98% cost savings at GPT-4-comparable
  quality; Berkeley's RouteLLM put a router in front instead, saving over 2x cost.
- OpenClaw's per-agent workspace (`soul.md`, `agents.md`, `opencloud.json`) is the
  routing surface: separate `local-brain` and `cloud-brain` agents let you revoke
  filesystem permission from the cloud agent, so a "read this financial CSV" prompt
  is refused by cloud and served by local.
- Lemonade's router supports keyword/regex rules, embedding-based semantic
  similarity (cosine score thresholds like 0.6 and 0.72), and an LLM classifier
  (Qwen3) as the routing policy, letting PII-bearing or short/simple prompts stay
  local while long or analytical prompts escalate to cloud Kimi K2.6 on Fireworks.

## Detailed Notes

### 00:00 — Framing and logistics
Maddie of AMD opens by explaining she is presenting on behalf of her VP, Ram, who
prepared the deck but could not attend; she will deliver the talk and then run the
hands-on workshop with her colleague Satia. Attendees are handed slips with a URL to
a prepared remote environment and asked to hold off logging in until the talk ends.
The framing thesis: the measure of work is changing from tokens to outcomes, and the
evidence comes from AMD's recent day-zero enablement work with Moonshot AI on Kimi K3.

### 01:34 — Chat is bounded, agents are not
An AI chat turn is a bounded task: prompt in, response out, human reads it, done. An
agentic run is unbounded — the agent plans, calls tools, inspects results, retries,
possibly spawns a whole graph of sub-agents — so the same nominal query might take
seconds or hours. From a capacity-planning view this destroys the old per-seat model,
because the compute assigned per user now varies by orders of magnitude.

### 03:02 — Three things this breaks
Budgeting breaks first: AMD budgeted a year of compute for the team and exhausted it
in a few weeks, an experience Maddie says is industry-wide, since one user can be 10
to 100x more expensive than another. Second, the hardware conversation changes:
context grows so fast across multi-turn agent runs that the bottleneck is memory
bandwidth, not FLOPs or tokens per second. Third, the scorecard changes — tokens per
second tells you little about the cost of a finished task.

### 04:18 — Caching as the unifying principle
Every turn repeats work from the previous turn: on the 12th run of a loop you are
recomputing everything from the first eleven. The fix is obvious in principle — keep
what you already computed — but the way it is done has changed, and AMD now attacks
it across three parallel silos: in the model, in the GPU serving stack, and on the
CPU, all aimed at not hitting the memory-bandwidth wall.

### 05:28 — Model layer: Kimi Delta Attention
The problem is that KV cache grows with every response and for very large models can
reach hundreds of gigabytes, far more than fits in HBM, the fastest GPU memory. Kimi
K3's answer is architectural: 69 of its 93 layers use Kimi Delta Attention (KDA), a
linear attention with recurrent layers, which fixes the number of tokens computed for
those layers. Measured on an AMD MI355 GPU node — eight GPUs, 288 GB each — the cache
came in at roughly 15.5 GB, dramatically cheaper to serve.

### 06:45 — GPU serving layer: tiered caching
Keeping every request's cache in HBM is not economically feasible in a data center.
For the new Moonshot model AMD redesigned the serving stack around a memory tier
hierarchy: HBM, then CPU DRAM, then SSD, then pooled memory. The insight is that
agent runs have long idle stretches while waiting on tool calls or CPU work, and you
want the GPU busy during that time, so caches get evicted downward rather than
discarded — and the prefix is ready again when the model is. This moved p99 time to
first token from 17.3 seconds to 5.4 seconds, a 3.2x speedup.

### 08:19 — CPU layer and the cache-hit-rate trap
Agentic workloads make CPUs far more relevant: tool calls and general execution run
there. Tokenization is a concrete example — caching and tokenizing only the new text
yields a flat 0.09 ms versus 1.7 s to redo the whole prompt. Maddie then addresses a
counterintuitive result: one configuration lowered cache hit rate from 88.5% to
87.5%, which looks worse, yet delivered the ~3x better time to first token described
earlier. The lesson is that hit rate is not the outcome; cost and time per successful
run are, and those are what should be reported. The winner is whoever finishes the
most tasks per dollar.

### 10:32 — Workshop framing: mixture of models
The hands-on half applies the same efficiency theme at the application layer, using
OpenClaw as the agentic runtime (not as a deep-dive subject) to demonstrate mixture
of models. Maddie plugs the free AMD developer program (courses, GPU credits,
monthly giveaways) and gives virtual attendees a form link to receive their own
workshop environment. The three pillars motivating routing: cost (not every token
deserves a frontier model — finding a file doesn't), quality (escalate when needed,
use specialized models where they fit), and privacy/security (personal files and
SSNs should not become someone else's training data).

### 12:45 — Routing: from MoE to mixture of models
Developers hear "routing" and think mixture of experts — routing inside the model.
Maddie traces that lineage from Hinton's 1991 work through its 2017 revival at much
larger scale with sparse gating and better expert-selection algorithms. The same idea
generalizes if the routing endpoints are whole *models* rather than experts. The
academic precedent for that: FrugalGPT (2023) ran a small model with a judge that
either accepted the answer or escalated to a cloud model, reporting ~98% total cost
savings with results comparable to GPT-4; Berkeley's RouteLLM instead put a router up
front to decide before any model runs, saving over 2x cost. The workshop covers a
third variant, semantic routing, implemented in AMD's Lemonade project: an embedder
vectorizes the incoming request and cosine similarity against defined rules picks the
target model. The hardware target is an AMD Ryzen AI "Halo" box — a purchasable small
form factor machine with iGPU, CPU and NPU over 128 GB of unified memory, enough to
serve models up to ~200B parameters at low precision as an always-on agent host.

### 17:00 — OpenClaw agents and four kinds of routing
OpenClaw is described as the agentic runtime that went viral earlier in the year and
is now the most popular open-source project of its kind. Each agent gets its own
workspace with markdown configuration files (`soul.md`, `agents.md`) plus
`opencloud.json` holding model choices and permissions. The workshop ships three
pre-built agents: `local-brain` (local model), `cloud-brain` (cloud Kimi model), and
`smart-router`. Four progressively harder routing techniques are covered: manual
`/model` switching, one dedicated agent per model, automatic rule-based escalation,
and semantic routing via Lemonade. The environment runs a local model on an AMD
Ryzen AI Max+ 395 using Lemonade, escalating to Fireworks AI serving the frontier
model on AMD MI355 GPUs, with a Lemonade dashboard on localhost:13305 and a terminal
command that reports which model handled the last prompt and its approximate cost.

### 27:01 — Act 1: dedicated local vs cloud agents
Asked why one would want separate agents rather than just `/model` switching, an
attendee answers "personal data," which Maddie expands: per-agent rules, permissions
and context are much easier to enforce than trying to condition one big agent.
Participants paste a command that strips filesystem permissions from the cloud agent
in its JSON config, restart the OpenClaw gateway to pick up the change, and then ask
`cloud-brain` to read a financial CSV — it replies that it has no local filesystem
access. Switching to `local-brain` and issuing the identical prompt prints the
financial report.

### 30:58 — Act 2: rule-based escalation in soul.md
Until now the human was the router. The `smart-router` agent automates it: its
`soul.md` requires every response to begin with exactly one of two classification
lines (cloud or local) and encodes rules — write code → cloud, read a file → local.
Escalation is implemented by spawning a sub-agent configured with the cloud model.
Live demo: "what does a four-year vesting schedule with a one-year cliff mean?"
prints `classification: local` and is answered on-device; "write a Python function to
calculate loan interest payments" prints `classification: cloud` and is dispatched to
the Fireworks model — OpenClaw spawns a small agent, passes the context, waits, and
returns the result. Maddie adds a practical tip: you can always "bully" the agent —
ask it what happened or what it did — if a result seems stuck.

### 36:23 — Act 3: Satia on the Lemonade router
Satia replaces hardcoded config with an automated setup. Architecturally, a prompt
goes from OpenClaw to a locally running Lemonade router which then decides: sensitive
questions go to a small local model, complex ones to a cloud model like Kimi K2.6, and
complex-but-sensitive ones to a slightly larger local model such as Qwen3. The scenario
is running a startup — onboarding and offboarding employees, answering benefits,
finance and legal questions — implemented as OpenClaw *skills*: markdown files in the
skills folder that point at data sources and state output expectations plus what the
agent is and isn't authorized to do.

### 38:36 — HR agent: PII-driven routing
The HR admin agent works over an `employees.csv` full of PII (SSNs, emails, phone
numbers). Onboarding an employee via the Fireworks cloud model succeeds — Jordan Lee
is written to the CSV — but the catch is that sensitive data was just exposed to a
cloud provider. Switching to the `user.hr-admin-router` model entry and onboarding a
second employee, the Lemonade dashboard shows the local model loading instead. The
router's config uses LLM-based routing: candidate models are the cloud model and a
small local Qwen3, with Qwen3 also acting as the routing LLM, under a plain-language
routing prompt — if you see personally identifiable information send it local,
otherwise send it to Fireworks. Result: zero data leaves the machine, with local TTFT
and TPS visible in the Lemonade logs.

### 42:36 — Benefits agent: keyword and regex rules
The benefits agent does RAG over a benefits handbook markdown file. Its router rules
are defined as keywords, regular expressions, and conditions on whether the input has
images or requires tool calling. "When does my 401k vesting cliff happen?" matches a
"simple benefits RAG" rule — keywords like 401k and vesting, plus a length condition
under 400 characters — and is answered locally at no cloud cost. A comparison/analysis
question instead matches "complex benefit analysis" (analysis, benchmarking keywords,
or prompts longer than 800 characters) and is routed to Fireworks Kimi K2.6, all
without the user switching models.

### 45:12 — Finance agent: semantic similarity plus LLM classifier
The finance agent does data analysis over CSV files and demonstrates the semantic
routing type. Concepts are defined per finance topic; an embedding model computes
cosine similarity between those concepts and the input prompt, scoring 0 to 1. "What
is our current burn rate" maps to the "simple metric lookup" label, and because the
score clears a 0.6 threshold it routes local. A multi-source analysis question maps to
a "deep modeling" concept, which combines two rules — an LLM classifier (Qwen3) rating
complexity above 0.5, or semantic similarity above 0.72 — and either firing sends the
prompt to the cloud model. The session closes with a scored challenge: solve the task
using the fewest tokens possible, using any combination of local model, cloud model,
Lemonade router, or plain routing, with gifts for the winners.

## Notable Quotes
- "The winner is whoever finishes the most tasks per dollar."
- "The whole problem is we need to report cost and time per successful run, not just tokens per second and those measures that we used to do before."
- "Not every token deserves that best frontier model out there."
- "Don't compute what you don't need to."

## Concepts Introduced
- [[Cost Per Finished Task]] — the outcome-based unit of work replacing tokens per second for unbounded agentic runs
- [[Kimi Delta Attention]] — linear attention with recurrent layers used in 69 of Kimi K3's 93 layers to bound KV cache growth
- [[Tiered KV Cache]] — spilling prefix cache across HBM, CPU DRAM, SSD and pooled memory so agent idle time doesn't waste GPU cycles
- [[Mixture of Models]] — generalizing MoE-style routing so the endpoints are entire models (local vs cloud) rather than in-model experts
- [[Semantic Routing]] — embedding an incoming prompt and using cosine similarity against defined concepts to pick a target model
- [[Lemonade Router]] — AMD's local model-serving project with keyword, semantic and LLM-classifier routing built in
- [[OpenClaw Agent Workspace]] — per-agent markdown and JSON config (soul.md, agents.md, opencloud.json) that carries model choice, rules and permissions
