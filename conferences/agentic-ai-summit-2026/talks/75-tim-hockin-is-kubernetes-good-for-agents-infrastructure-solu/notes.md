---
type: Talk Notes
title: "Is Kubernetes Good for Agents? Infrastructure Solutions for Agent Shaped Problems"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "75"
speaker: Tim Hockin
speaker_org: Google
track: compass
session_type: talk
video: https://youtube.com/watch?v=PtLed3i88AA
tags: [kubernetes, agent-infrastructure, sandboxing, suspend-resume, snapshotting, multi-tenancy, open-source, cloud-infrastructure]
timestamp: 2026-08-13T00:00:00Z
---

# Is Kubernetes Good for Agents? Infrastructure Solutions for Agent Shaped Problems

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Tim Hockin (Google)
**Video:** [YouTube](https://youtube.com/watch?v=PtLed3i88AA)

## TL;DR
Tim Hockin, a longtime Kubernetes maintainer at Google, argues that agentic workloads
are structurally mismatched with Kubernetes: they are bursty (short spurts of work
separated by minutes to weeks of idle), untrusted (so they must run sandboxed and
single-tenant, killing the overhead amortization Kubernetes relies on), and
human-in-the-loop (so perceived latency matters). Today operators only have two bad
options — naive pod-per-agent with multi-minute idle-timeout waits that burn resources,
or a bespoke DIY control plane inside a mega-sandbox per machine that reinvents half of
Kubernetes. Google's answer is **Agent Substrate**, an open-source project that
multiplexes agents onto pre-warmed workers via aggressive suspend/resume against a
"golden snapshot," aiming to collapse idle-hold windows from tens of minutes into
low-three-digit-millisecond wake-ups. The target scale is billions of managed sessions
and tens of thousands of activations per second, on the observation that agents are
idle ~99.999% of the time.

## Key Takeaways
- Agent workloads break the three assumptions Kubernetes was built on: long-running
  processes, horizontal scale-out, and amortizable per-instance overhead.
- Because agent code is untrusted, each agent needs its own sandbox and must be
  single-tenant — you cannot share a sandbox without defeating its purpose — which
  forfeits most overhead-amortization optimizations.
- Kubernetes pod startup is "fast, seconds usually, but that's not fast enough"; agents
  that load runtime environments or browsers can add 10–15 seconds or more on top.
- The dominant workaround is idle-timeout hold: keep the pod alive between turns for
  anywhere from tens of seconds to tens of minutes, consuming resources nobody else can
  use, per agent instance per user.
- Warm pools and suspend/resume can mitigate this, but Kubernetes supports neither
  natively, so operators end up working around the platform.
- The alternative pattern — one giant per-machine workload with a bespoke manager
  scheduling into a mega-sandbox — is efficient but opaque to Kubernetes, reinvents
  large parts of it, and is too operationally heavy for startups.
- Agent Substrate's core primitives: **actor** (an agent/sandbox instance), **actor
  template** (the "cookie cutter," specifying gVisor vs. micro-VM sandbox tech),
  **worker** (a Kubernetes pod that serially hosts assigned actors), **aglet**
  (per-node worker manager, needed for networking), and **agnet** (an "enlightened
  proxy" that triggers wake-ups on incoming traffic).
- The controller pre-boots each actor template and stores a **golden snapshot**; new
  actors resume from that snapshot in a couple hundred milliseconds, then get paused
  and snapshotted again the moment a turn completes, freeing the worker.
- Stated goals: billions of sessions under management, thousands to tens of thousands
  of activations per second, wake-up times in the low three-digit milliseconds, on
  clusters from a one-node laptop `kind` install up to 200,000 nodes.
- Agent Substrate is open source but pre-production grade; Hockin's ask is for
  real-world requirements and usage context rather than code.

## Detailed Notes

### 00:02 — Framing: agents as an infrastructure problem
Hockin opens by noting his Kubernetes background disposes him to see agentic AI from
the bottom up. Customers arrive with wildly different kinds of agents but converge on
the same complaint: they need to run a lot of them and are not getting the efficiencies
they expect. That has prompted a fair question — is Kubernetes even the right platform?

### 01:21 — Four properties that make agents hard
He enumerates what distinguishes agentic workloads. They are **bursty**: short spurts
of activity followed by idle periods of minutes, hours, days, or weeks, which naively
means large amounts of stranded resources. They are **untrusted**, so they must run in
sandboxes, and sandboxes cannot be shared, forcing **single tenancy** and eliminating
overhead amortization. And they are **human-in-the-loop**, making them acutely
sensitive to perceived latency. Kubernetes, by contrast, was built for long-lived,
horizontally scalable services where costs amortize.

### 02:25 — State of the art, pattern one: pod per agent
The first observed pattern uses Kubernetes' **runtime class** extension point — default
OCI/Docker-style containers, but also gVisor and micro-VM classes. An event (a user
starting a chat session) instantiates a dedicated single-tenant agent sandbox pod. Pod
startup is seconds, plus 10–15+ seconds if the agent loads a runtime environment or a
browser. Once ready, the user gets one turn — and then the question is what to do next.

### 03:51 — The idle-timeout tax
Because startup isn't free, operators hold the pod open waiting for the next event. How
long is a per-deployment math problem that depends on agent startup cost; Hockin has
seen holds from tens of seconds to tens of minutes. Throughout that window the agent
occupies resources nobody else can use, and the cycle can restart at 9:59 into a
10-minute timeout. Eventually the pod times out, state is either discarded or
persisted, and the pod terminates. This happens for every agent instance for every
user. Warm pools and suspend/resume help, but Kubernetes supports neither natively.

### 05:02 — State of the art, pattern two: DIY control plane
The second pattern is a giant workload per machine containing a manager application — a
bespoke control plane that schedules work into a mega-sandbox and owns lifecycle. It
can be very efficient, but everything is opaque to Kubernetes, it reinvents large parts
of the platform, it's complicated to build, and it's hard for smaller companies and
startups to operate.

### 05:34 — Motivation: open always wins
Twelve years into Kubernetes, Hockin states a "deeply held belief" that in
infrastructure, open always wins. Earlier this year his team set out to combine the best
of both patterns — leaning on Kubernetes where possible (nearly everyone has some in
their fleet) and building new components only where necessary. He is explicit that
there is no earth-shaking research here; the contribution is gluing together the best
ideas already circulating among customers into something everyone can use.

### 06:19 — Agent Substrate and its goals
Agent Substrate is the open-sourced result. The model: eliminate idle resources by
using suspend/resume plus cloud storage to multiplex agents onto **pre-warmed runners**,
aggressively suspending and resuming so that the 10-second-to-10-minute idle hold
collapses to a second or less. Because Google sees things at large scale, the targets
are billions of sessions under management, thousands to tens of thousands of activations
per second, and wake-up latency in the low three-digit milliseconds.

### 07:12 — Vocabulary: actors, templates, workers, aglet, agnet
An **actor** is the generic stand-in for an agent, sandbox, or agent-like thing. An
**actor template** is the cookie cutter to the actor's cookie, carrying details like
which sandbox technology (gVisor or micro-VM) to use; many templates can coexist in one
substrate. A **worker** is usually a Kubernetes pod — the thing that actually consumes
resources — which waits for an actor assignment and can run many actors serially; a
cluster can hold many workers. **aglet** is the per-node manager for all workers on a
node, needed for networking reasons. **agnet** is the "enlightened proxy" that triggers
wake-ups when traffic arrives.

### 08:06 — Deployment topology
Any modern Kubernetes cluster works, including `kind` on a laptop. The cluster admin
deploys an Agent Substrate instance comprising an API server and storage layer, a
controller that synchronizes data in and out of Kubernetes, one or more worker pools
(which create deployments, which create pods), aglets to manage the workers, and the
agnet proxy bridging outside traffic to the inside world. When the substrate admin
creates an actor template, the controller spins it up, takes a **golden snapshot**, and
stores it for later reuse.

### 08:51 — Request lifecycle (partly aspirational)
Hockin flags that parts of this layer are still being built. A higher-order system
creates an actor from a template — notably, creating an actor does not run it. When the
user sends the first prompt, it is routed to the agnet proxy, which wakes the actor and
assigns it to a worker via the router over a private connection. Since the actor is
new, it wakes from the golden snapshot; the proxy forwards the message to the now-running
actor, and the whole thing takes a couple hundred milliseconds (still being optimized).
As soon as the turn completes, the actor is presumed idle, so the system **pauses** it,
snapshots it, shuffles the data off, and marks the worker unassigned and reusable — all
at roughly the speed of an API operation. Repeat prompts restart the cycle; when
messages stop entirely, state is shuffled to cloud storage and the actor sleeps.

### 10:05 — Scale arithmetic and call for feedback
Zooming out: a cluster may be one laptop node or 200,000 cloud nodes, each running
multiple workers, with agents idle 99.999% of the time — the arithmetic behind the
billions-of-sessions target. Agent Substrate is open source but pre-production grade,
with a push to reach a workable state by the end of fall. The most useful contribution
Hockin asks for is not code but experience, requirements, and context about what people
are actually doing with agents.

## Notable Quotes
- "Agents are very bursty. They tend to work in in very short spurts and then go idle for a long time, minutes, hours, even days, weeks at a time."
- "Starting up a pod on Kubernetes is not the thing that Kubernetes does the fastest. It's not optimized for that, it's not built for that. It's fast, seconds usually, but that's not fast enough."
- "I have a deeply held belief that when it comes to infrastructure, open always wins."
- "Each of those agents are idle 99.999% of the time, so you can do the math and see we're driving up to those billions of numbers."

## Concepts Introduced
- [[Agent Substrate]] — Google's open-source Kubernetes-based platform that multiplexes suspended agents onto pre-warmed workers.
- [[Golden Snapshot]] — a pre-booted point-in-time image of an actor template used to resume new actors in hundreds of milliseconds.
- [[Actor Template]] — the "cookie cutter" spec for an actor, including which sandbox technology it uses.
- [[Suspend and Resume Multiplexing]] — pausing and snapshotting an agent the instant a turn ends so its worker can serve another agent.
- [[Runtime Class]] — the Kubernetes extension point that selects a sandbox implementation (OCI container, gVisor, micro-VM) for a pod.
- [[Single-Tenant Sandboxing]] — the requirement that untrusted agent code get a dedicated, unshared sandbox, forfeiting overhead amortization.
- [[Idle Timeout Hold]] — keeping an agent pod alive between turns to avoid restart cost, at the price of stranded resources.
