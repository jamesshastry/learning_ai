---
type: Talk Notes
title: "ScarfBench: Can Agents Migrate Enterprise Java?"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "156"
speaker: Rahul Krishna
speaker_org: IBM Research
session_type: talk
video: https://youtube.com/watch?v=TLuDkgMQFpI
tags: [code-migration, enterprise-java, agent-benchmarks, application-modernization, behavior-preservation, coding-agents, software-refactoring]
timestamp: 2026-08-13T00:00:00Z
---

# ScarfBench: Can Agents Migrate Enterprise Java?

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Rahul Krishna (IBM Research)
**Video:** [YouTube](https://youtube.com/watch?v=TLuDkgMQFpI)

## TL;DR
Enterprise Java applications routinely outlive the frameworks they were written in, and modernizing them means swapping the technology stack while preserving decades of institutional knowledge — business rules, data semantics, workflows, integrations — that lives not in the code but behind framework machinery like dependency injection, annotations, proxies, reflection and interceptors. IBM Research built **ScarfBench** (Self-Contained Application Refactoring Benchmark) to test how well coding agents perform these migrations: 38 applications hand-converted by subject matter experts across Spring, Quarkus and Jakarta, yielding 114 variations and roughly 228 direct transformations, each with handwritten behavioral tests ranging from curl smoke tests to Playwright browser tests. The headline result is a sharp gap between *compiles and deploys* and *behaves the same*: only **2–14%** of agent migrations preserved the source application's exact behavior, making compilation a misleadingly weak success signal. The results also show migration is **asymmetric** — some frameworks are hard to migrate to and others hard to migrate from — so Spring→Quarkus is a genuinely different problem than Jakarta→Spring.

## Key Takeaways
- Legacy enterprise Java applications outlive their frameworks; modernization targets supported runtimes, better security, and modern deployment modalities, but must **replace the stack while preserving behavior**.
- The institutional knowledge embedded over decades — business rules, data semantics, workflows, integrations — is the thing at risk, and much of it is not visible in the source code.
- Frameworks hide runtime behavior behind their APIs via **proxies, reflection, interceptors, dependency injection and annotations**, so there is no one-to-one equivalence between, e.g., a Spring app and a Jakarta app.
- Migrated apps can build and run correctly yet contain **silent failures that only surface at deployment time**.
- ScarfBench = **Self-Contained Application Refactoring Benchmark**, with two goals: measure agent effectiveness at framework migration, and use the agent trajectories to build a "field manual" for building agentic modernization solutions.
- It splits into **focused applications** (self-contained apps exercising a single architectural tier) and **whole applications** (tiers composed into cohesive business use cases, present both as a monolith and as an equivalent microservice deployment).
- Scale: **38 applications → 114 variations → ~228 direct transformations**, all manually converted across Spring, Quarkus and Jakarta by IBM subject matter experts.
- Every migration ships **handwritten behavioral tests**: curl-based HTTP/HTTPS smoke tests, checks on messaging, database commits and rollbacks, and Playwright tests for browser endpoints verifying user actions and data propagation match the source app.
- **Only 2–14% of agent migrations preserved exact source behavior**, even though agents are good at producing code that compiles and deploys — compilation is a false positive signal for migration quality.
- Migration difficulty is **asymmetric across framework pairs**: some frameworks are hard targets, others are hard sources, and the direction materially changes the problem.

## Detailed Notes

### 00:02 — Why enterprise Java modernization matters
Rahul Krishna, a senior research scientist at IBM Research, frames the problem: enterprise Java applications remain business-critical and consistently outlive the frameworks they were originally written in. Modernization moves them onto newer frameworks for supported runtimes, better security, and modern deployment modalities. The critical asset is the institutional knowledge accreted over several decades — business rules, data semantics, workflows, integrations — which means migration has to replace the underlying technology stack *while preserving application behavior*, not merely produce equivalent-looking code.

### 01:23 — Why frameworks make this hard
Legacy Java frameworks hide runtime behavior behind their APIs, using proxies, reflection and interceptors that the source code itself never expresses; the framework supplies that behavior at runtime. As a consequence there is no one-to-one equivalence between an application written in Spring and the same application in Jakarta. The practical hazard is that a migrated application may build correctly and run correctly while harboring silent failures that only appear at deployment time.

### 02:01 — The tiered architecture of a typical enterprise app
To ground the benchmark, Krishna walks through the standard layered structure: a presentation layer surfacing the app through a browser or phone client, down to a data access layer performing database reads and writes, tied together by cross-cutting concerns like configuration and security. The difficulty is that business logic sits behind framework APIs with their own idiosyncrasies — dependency injection, annotations — so hunting for it in the code may turn up nothing. And although the tiers are conceptually separate, a deployed application has all of them interacting simultaneously.

### 03:15 — ScarfBench: definition and objectives
ScarfBench stands for **Self-Contained Application Refactoring Benchmark**. It has two objectives: first, to measure how effective agents actually are at migrating and modernizing applications from one framework to another; second, to mine the agent trajectories for a field manual on how to build agentic solutions for modernization generally.

### 03:41 — Focused vs whole applications
The benchmark is split into two groups. **Focused applications** are self-contained apps targeting a single architectural layer, which isolates whether an agent is, say, competent at the presentation layer but weak at integration or dependency injection. **Whole applications** compose those layers into cohesive business use cases, and are captured both as a monolith and as an equivalent microservice deployment — reflecting that real deployed applications have every layer interacting at once.

### 03:58 — Construction: manual expert conversions across three frameworks
IBM subject matter experts manually converted each benchmark application across Spring, Quarkus and Jakarta. Each row of the application table is one app, and a unit of migration is any app moving from one framework to another. Doing all pairs was deliberate: migrations are asymmetric, with Spring→Quarkus posing very different problems from Jakarta→Spring.

### 05:13 — Scale and handwritten behavioral tests
At a glance: about 38 individual applications, translating to 114 variations of those applications and roughly 228 direct transformations. The distinguishing feature is the handwritten test suite — as developers migrated each application they wrote tests for the behaviors expected at deployment. These range from HTTP checks confirming the app is hosted over HTTP/HTTPS down to JSP page tests verifying that browser click actions propagate data correctly.

### 05:52 — Smoke tests and Playwright tests
A representative smoke test is a curl check that the app deployed in the target framework exposes the same HTTP ports — nominally a health check, but the smoke suite also covers whether messaging works and whether database updates, commits and rollbacks behave as expected. For applications with a browser endpoint, Playwright tests verify that user actions on the migrated application look identical to the source app.

### 06:26 — Results: compilation is a weak signal
A large number of coding agents were evaluated, with fuller results, taxonomies and failure modalities in the paper. The highlight: agents are effective at migrating applications so that they compile and deploy, but poor at maintaining behavior in the target. Only **2–14%** of migrations exhibited exactly the same behavior as the source. Compilation turned out to be a weak signal that gave a false impression of agent competence. The migration flows also show clear asymmetry — certain frameworks are difficult to migrate to and others difficult to migrate from — indicating inherent per-pair complexity rather than a uniform difficulty. The paper contains the failure taxonomy and guidance on building better modernization agents.

## Notable Quotes
- "Applications that are written in Java remain critical... the applications themselves often outlive the frameworks."
- "Migration must replace the underlying technology stack... while preserving the application behavior."
- "It might seem like they build correctly and they run correctly, but there might be silent failures that will only show up at deployment time."
- "Only 2 to 14% of the migrations actually had the exact same behavior that the source application had, and compilation itself was a weak signal."

## Concepts Introduced
- [[ScarfBench]] — IBM Research's Self-Contained Application Refactoring Benchmark for agent-driven enterprise Java framework migration.
- [[Behavior-Preserving Migration]] — replacing an application's technology stack while keeping observable deployed behavior identical.
- [[Framework-Hidden Runtime Behavior]] — business logic realized by proxies, reflection, interceptors, DI and annotations rather than by visible source code.
- [[Focused vs Whole Applications]] — the benchmark's split between single-tier self-contained apps and full multi-tier business applications.
- [[Compilation as a Weak Signal]] — the finding that building and deploying successfully badly overstates migration quality.
- [[Migration Asymmetry]] — the observation that framework migration difficulty depends on direction, with hard-to-enter and hard-to-leave frameworks.
- [[Handwritten Behavioral Test Suite]] — expert-authored curl smoke tests and Playwright browser tests that define migration correctness.
