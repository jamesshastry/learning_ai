---
type: Talk Notes
title: "Workshop: Build AI Agents That Survive Failure"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "110"
speaker: Nikolai Velkin
speaker_org: Temporal
session_type: workshop
video: https://youtube.com/watch?v=QjVpE6-G18U
tags: [durable-execution, temporal, agentic-loop, multi-agent, fault-tolerance, openai-agents-sdk, workflow-orchestration, human-in-the-loop]
timestamp: 2026-08-13T00:00:00Z
---

# Workshop: Build AI Agents That Survive Failure

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Nikolai Velkin (Temporal)
**Video:** [YouTube](https://youtube.com/watch?v=QjVpE6-G18U)

## TL;DR
A hands-on workshop arguing that agents are distributed systems and should be built
with durable execution rather than bespoke retry code. Velkin frames the agentic loop
as an LLM decision-maker that repeatedly chooses between calling a tool and returning a
final answer, then shows how Temporal splits that loop into a deterministic *workflow*
(business logic) and non-deterministic *activities* (LLM calls, HTTP requests, DB
queries) whose full event history is recorded. Participants run a weather agent built on
the OpenAI Agents SDK inside a Temporal workflow, deliberately kill the weather API from
a network control panel, watch the workflow sit in `running` state retrying with
exponential backoff, then restore the API and see it complete "as though a failure never
happened." The second half scales this to multi-agent orchestration: a personal-assistant
agent that fans out to a Formula 1 agent over Nexus and a weather agent as a child
workflow, motivated by context poisoning, distraction, clash, and confusion in
single-overloaded-agent designs.

## Key Takeaways
- An agent is just an LLM in a loop: it decides whether it has enough context to answer
  or must call a tool, ingests the tool output, and repeats. Frameworks hide this, but
  it is fundamentally a `while true` loop of roughly 50 lines you could write yourself.
- Temporal's model is a two-way split — deterministic business logic goes in a
  **workflow**, every non-deterministic step (LLM call, API call, DB query) goes in an
  **activity** so it can be recorded and replayed.
- Failure handling is positional, not code-level: Temporal pauses at the exact point in
  the recorded history, waits "seconds, minutes, or years" for the failure to resolve,
  then resumes. Waiting consumes no resources because the history is already durable.
- Temporal claims six nines of reliability, with SDKs for Python, TypeScript, Java, Go,
  and Ruby.
- Default retry policy retries forever with automatic exponential backoff and backoff
  coefficients — logic you would otherwise hand-roll ("it can get a bit hairy").
- The OpenAI Agents SDK integration wraps tools with `activity_as_tool`, so one line of
  code confers durability on every tool call; `runner.run` supplies the agentic loop.
- Live failure demo: turning off the weather API produced `service error 503 service
  unavailable`, the workflow stayed in `running` state retrying, and re-enabling the API
  let it finish with no code changes and no lost work.
- Motivation for breaking one agent into many: context poisoning, distraction, context
  clash, and confusion all worsen as you pile more tools and context into a single agent.
- Three ways to invoke a sub-agent in Temporal — as an activity, as a **child workflow**,
  or via **Nexus**, a contract/API boundary that lets you segregate agents by team
  domain, region, security posture, or deployment cadence while keeping caller code
  unchanged.
- Wrapping agents in workflows buys observability: the Temporal UI shows the full
  timeline of every model invocation and tool call with exact inputs and outputs, and
  Nexus calls render as clickable links into the sub-agent's own workflow history.

## Detailed Notes

### 00:02 — Framing and workshop plan
Velkin introduces himself as a staff developer advocate at Temporal (and notes this is
his first ever public Temporal workshop). The plan is four hands-on modules: foundations
of agentic AI systems, building one with the OpenAI Agents SDK, human-in-the-loop, and
orchestrating micro-agents — all made durable with Temporal, following on directly from
the preceding talk by Johan. He flags upfront that an hour will not cover all four and
promises the GitHub repo afterwards.

### 01:25 — What an agentic loop actually is
An LLM can reason over the context it is given but cannot take action when it lacks
information. The agentic loop supplies that capability. You seed it with instructions
and goals ("you're a travel assistant; find a flight to Miami, ask for confirmation
before booking"), hand that to the LLM as decision-maker, and the LLM chooses between
calling a tool and producing a final answer. Tools are whatever you declare to the LLM —
in Codex or Claude they come from the harness, but you can supply your own. The loop
continues gathering information until the model can answer comfortably.

### 03:30 — Audience poll and the Temporal model
A live poll shows most attendees have either never heard of Temporal or heard of it but
never used it, so Velkin adjusts expectations. He states the core pitch: Temporal lets
you "write code as though failures don't exist." Agents *are* distributed systems. You
put the sequence of steps you want executed in a workflow and pull the non-deterministic
steps — API calls, LLM calls, database queries — out into activities. Wrapping those in
a Temporal SDK builds a history of everything performed; on failure, execution pauses at
that point in history and resumes when the failure resolves, with no resource cost while
waiting. He cites six nines of reliability and lists the supported SDKs. The list of
things that can fail is long: network flakiness on LLM calls (he was rate-limited with a
429 by OpenAI that morning), API failures, rate limits, services going down, AWS going
down.

### 07:33 — Exercise 1: a durable weather agent
Attendees open an Instruqt browser lab (Docker-backed, ~90s boot) with tabs for a worker
terminal, a starter terminal, the Temporal UI, a network control panel for simulating
failures, and a code editor with `exercise/` and `solution/` folders. In
`tools/workflow.py` the imports pull in the OpenAI Agents SDK plus locally defined tools
— plain HTTP requests to get coordinates, IP-based location info, and weather — which
live in `tool_activities` and are already wrapped as activities. Students uncomment the
agent construction: a name, the system prompt, model `gpt-4o`, and the tool list passed
through `activity_as_tool` so every tool inherits durability. Velkin notes tools could
equally be MCP server calls. Then a worker is started — the process that polls the task
queue to find work in the backlog — and the starter fires the workflow with the query
"what is the weather in Tokyo?"

### 16:43 — Reading the workflow in the Temporal UI
The completed workflow's timeline shows the full sequence: invoke model activity, get
coordinates, invoke model activity, get weather, invoke model activity. Each step is
clickable, exposing headers, the exact input sent to OpenAI, and the raw output —
including the abstracted-away plumbing the code never shows. `get_coordinates` received
`Tokyo` and returned its latitude and longitude; `get_weather` took those coordinates and
returned 79.6°F plus wind speed, matching what the CLI printed. Velkin singles this
visibility out as the thing he most values about Temporal.

### 19:08 — Breaking it on purpose: durability in real time
Using the network control panel, the weather API is switched off — simulating an
enterprise network block, an API outage, or an AWS outage. Re-running with "what is the
weather in London" leaves the workflow in `running` state instead of failing. The UI
shows the failing call retrying with `service error 503 service unavailable`, governed by
the default retry policy, which retries forever with automatic exponential backoff.
Velkin explains backoff with an LLM-cost example: after 10 failed calls wait 10 seconds,
after the next 10 wait 30 — logic you would have to write yourself without Temporal.
Turning the weather API back on lets the workflow resume from exactly where it broke,
with no code changes and no extra resources consumed, and London's weather prints.

### 23:04 — Hand-rolled loop vs. SDK loop
Velkin contrasts the two code paths side by side. A self-made agentic loop is a
`while true` that waits for user input, decides whether there is enough information, and
either calls tools or answers — roughly 50 lines of orchestration you own. With the
OpenAI Agents SDK it collapses to `runner.run(agent, query)`, with the loop handled behind
the scenes; the only Temporal-specific addition is `activity_as_tool` for durability.

### 25:13 — Quiz interlude
A gamified quiz with a leaderboard and swag for the top three reinforces the key points:
the LLM is the decision-maker that chooses the next action; the loop in the exercise came
from `runner.run` rather than hand-written code; `invoke_model_activity` is the activity
called on each model turn; and — "our core reason for existing" — LLM calls are wrapped
in activities precisely because they are non-deterministic and must be replayable, while
deterministic business logic stays in the workflow.

### 30:34 — Why break one agent into many
Short on time, Velkin polls the room and skips human-in-the-loop in favour of multi-agent
orchestration. He recaps what human-in-the-loop would have added: a tool that asks for
and waits on human feedback or approval, the same way ChatGPT waits for your reply before
continuing. The single agent, now carrying tools plus a human-in-the-loop tool, is
"becoming very busy." The failure modes of over-stuffed context are context poisoning,
distraction, context clash, and confusion — the more you provide, the harder it is for
the LLM to reason. The fix is decomposition into a personal-assistant entry-point agent
that routes to specialist weather and Formula 1 agents.

### 33:38 — Three ways to call a sub-agent, and Nexus
Sub-agents can be invoked as an activity, as a child workflow (the main workflow starts a
separate decision-making workflow, the two tied together), or through Nexus. Nexus is
described as an API/contract boundary between workflows: you expose a service name and
endpoints, and callers get only those. It enables segregation by team domain, region,
security concern, or code/deployment requirements — one agent can ship on a different
cadence than another. Because the contract is stable, the implementation behind it can
change (v1 to v2) without callers changing code.

### 34:43 — Exercise 5: the personal assistant orchestrator
The architecture diagram walks from one agent to three. A query like "what's the weather
for the next F1 race?" enters the personal assistant workflow. It calls the F1 tool as a
Nexus operation, which runs the F1 agent in a separate file on a separate task queue;
that agent calls a hosted F1 MCP server fronting the real F1 APIs. With the race known
but the weather still missing, the assistant calls the weather agent as a child workflow
on yet another task queue, which invokes the `get_coordinates` and `get_weather`
activities. Everything flows back for a final answer like "at the Singapore Grand Prix,
expect 30°C." In the editor, students uncomment the weather-tool child-workflow block and
the F1 Nexus tool block in `personal_assistant.py`, and must remember to add both to the
agent's tools object.

### 39:01 — The mental model that unlocks Temporal
Velkin volunteers that his own hardest part of learning Temporal was the mental model:
put the process in a workflow, identify every non-deterministic thing you do, pull those
out into activities (which are just functions), and sequence those functions in the
workflow. Once that clicks, "all we do is code for the happy path" — failures happen and
Temporal holds the queue and the history until execution can proceed.

### 42:30 — Running and breaking the multi-agent system
Because there are multiple workflows there are multiple workers, each a separately
deployable unit — a personal assistant worker and an F1 worker are started. The query
"when is the next F1 race and what's the weather there right now" produces two concurrent
workflows in the UI. The personal assistant returns the Dutch Grand Prix on August 23rd at
64.7°F, with a timeline showing the Nexus call (clickable through to the F1 expert
workflow's own history: gathered F1 data, called the F1 API, returned it) and the child
weather agent workflow. Turning the weather API off again and re-running shows the
failure localized precisely — this time at `get_coordinates` inside the weather agent
workflow — with the parent left running. Restoring the API lets both workflows complete,
after a delay set by the retry policy's exponential backoff.

### 47:05 — Closing quiz and wrap-up
Final quiz questions cover which components count as specialists (the child-workflow-as-
tool being the Temporal primitive), what happens if the tools are never added to the
tools object (the workflow still starts and the activity still runs, but with no tools to
call it returns invalid information), the observability value of wrapping specialists in
workflows, and what Nexus buys over direct imports. Velkin closes asking for LinkedIn
follows (where he will post the workshop content) and constructive feedback via the
Instruqt feedback tab, and points people to the Temporal Slack community.

## Notable Quotes
- "Temporal allows you to write code as though failures don't exist."
- "Agents are distributed systems, right?"
- "Whenever any kind of failure occurs, we pause at that point in history and we will wait for that failure to be resolved which can be seconds, it can be minutes, it can be years."
- "Once you overcome that gap, the rest of the stuff becomes really cool and really easy because all we do is code for the happy path."

## Concepts Introduced
- [[Agentic Loop]] — an LLM repeatedly deciding whether to call a tool or emit a final answer until it has enough information
- [[Durable Execution]] — recording every step of a process so it can pause at a failure and resume later as if nothing broke
- [[Temporal Workflow]] — the deterministic container for business logic whose event history is persisted and replayable
- [[Temporal Activity]] — a wrapped non-deterministic step (LLM call, HTTP request, DB query) that Temporal retries and records
- [[Child Workflow]] — a separate workflow started by and tied to a parent, used here to run a specialist sub-agent
- [[Temporal Nexus]] — a stable API/contract boundary between workflows enabling segregation by team, region, security, or deploy cadence
- [[Exponential Backoff Retry Policy]] — Temporal's default retry behavior with growing wait intervals between attempts
- [[Context Degradation]] — poisoning, distraction, clash, and confusion that arise when one agent carries too much context
