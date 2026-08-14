---
type: Talk Notes
title: "Narada AI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "46"
speaker: Dave Park
speaker_org: Narada AI
track: plenary
session_type: startup-spotlight
video: https://youtube.com/watch?v=fQxBbJvSgsI
tags: [enterprise-automation, computer-use-agents, llm-compiler, long-horizon-tasks, synthetic-data, self-healing-agents, rpa, startup-spotlight]
timestamp: 2026-08-13T00:00:00Z
---

# Narada AI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Dave Park (Narada AI)
**Video:** [YouTube](https://youtube.com/watch?v=fQxBbJvSgsI)

## TL;DR
Dave Park, CEO and co-founder of Narada AI, pitches an agentic automation platform purpose-built for long-horizon enterprise workflows in HR, IT, and finance — ERP testing, data reconciliation across silos, and order/invoice/bill processing — where APIs are unavailable and work must be done through the UI. His diagnosis: hard-coded RPA scripts break whenever an interface changes, while general-purpose AI models hallucinate midstream when confronted with real-world exceptions (login failures, timeouts, config drift, duplicate CRM records). Narada's answer is three-part: automatically map each customer's application configuration and generate tailored agents from natural-language descriptions or screen recordings; harden them against failure using curated synthetic test environments plus the team's LLM Compiler planning-and-execution framework, which decomposes long tasks into granular steps with unit testing, guardrails, exception handling, and self-healing at each one; and reuse the learned execution path to replay high-volume workloads with far less compute. The company is built around UC Berkeley AI talent (Kurt Keutzer and Amir Gholami, who led the underlying research) and offers free proof-of-concepts in a matter of days.

## Key Takeaways
- The pain the company found in hundreds of customer discovery meetings was not co-pilot-style tasks but **long-horizon processes** — ERP testing, cross-silo data validation and reconciliation, and order/invoice/bill processing spanning legacy apps, SaaS portals, and the web.
- Because APIs are limited or absent for many steps, these workflows require **operating through the UI**: visually reasoning about the screen, then clicking, typing, and scrolling.
- Two conventional approaches both fail: scripted bots break on any interface change; general-purpose models hallucinate midstream on real-world exceptions (login issues, dropped connections, timeouts, config changes, duplicate entries in systems of record).
- Narada generates agents **dynamically on the fly** from natural-language process descriptions or screen recordings, after proprietary techniques automatically map the customer's specific application configuration.
- Robustness comes from **curated test environments and training grounds built with synthetic data**, derived from studying why and where AI agents fail, used to develop harnesses that recover from production exceptions.
- The team's **LLM Compiler** agentic planning-and-execution framework decomposes long-horizon tasks into many granular steps and injects unit testing, exception handling, guardrails, and self-healing at each step.
- The same configuration-mapping mechanism doubles as a **cost optimization**: once the execution path through an interface is mapped, subsequent iterations (thousands of orders or claims) run with far less compute and higher speed and accuracy.
- Computer-use coverage spans **legacy green-screen terminals, browser-based portals and SaaS tools, and remote desktops over Citrix**, combining computer vision with HTML/DOM analysis to see full page context including hidden elements.
- Two customer examples: a competitive-pricing crawl across **23 countries** requiring hundreds of steps at high accuracy, and a customer with **4,000 billing portals** that have no API support.

## Detailed Notes

### 00:02 — Who Narada serves
Dave Park opens as CEO and co-founder of Narada AI, framing the company by its customer base: Fortune 100 accounts in pharma and tech, Fortune 500 corporations in automotive and hospitality, and healthcare organizations. The promise is AI automation that works "reliably, robustly, and cost-efficiently" on the most complex workflows those organizations have — the framing that the rest of the pitch defends.

### 00:35 — The problem: long-horizon, UI-bound enterprise processes
Before building, the team ran hundreds of customer meetings to understand why so many HR, IT, and finance processes were still manual. The answer was that the pain sits in long-horizon processes, not simple co-pilot tasks: ERP testing, data validation and reconciliation across multiple silos, and order/invoice/bill reconciliation and processing. These span multiple ecosystems — legacy applications, SaaS portals, and the open web — and because APIs cover only some of the steps, the work has to be done through the UI, with visual reasoning about the screen followed by clicking, typing, and scrolling.

### 01:30 — Why existing approaches break
Park frames a two-sided failure. Conventional automation — hard-coded scripts and RPA bots — breaks whenever anything in the interface changes. General-purpose AI models fail the other way: they hallucinate at some point midstream because messy production environments throw exceptions the model was never conditioned on. He enumerates the exception classes concretely: login issues, connections going down, timeouts, changes in application configuration, and deduplication problems where multiple entries in a CRM or other system of record could all qualify as the match.

### 02:15 — Team and backing
To attack the problem Park teamed with UC Berkeley researchers. He notes his first company came out of his Stanford CS PhD with a decent outcome, but that building something a hundred times bigger required different collaborators: Kurt Keutzer, longtime AI professor at UC Berkeley, and Amir Gholami, who led the research behind Narada at the Berkeley AI lab. Investors include Venk Shukla at Morado Vista Capital plus co-founders and CEOs of leading AI companies.

### 03:08 — The platform: three pillars
Narada is positioned as an agentic automation platform purpose-built for enterprise applications and workflows, resting on three claims. First, proprietary techniques automatically map each customer's application configurations and interfaces, so that from natural-language process descriptions or even screen recordings the platform can dynamically generate agents tailored to that environment. Second, accuracy and robustness come from taking the team's learnings about why and where agents fail and turning them into curated test environments and synthetic-data training grounds, used to develop and test harnesses that can recover from real-world exceptions at any point in the process. Third — and Park flags this as the important one — the same mapping-and-learning mechanism can be repurposed to optimize high-volume workloads.

### 04:11 — LLM Compiler and step-level safety
The execution layer draws on research the team led into an agentic planning and execution framework called the LLM Compiler. Its role here is decomposition: long-horizon tasks are broken into many granular steps, and unit testing, exception handling, guardrails, and self-healing are incorporated at each step to keep the automation on track rather than letting a single midstream error propagate.

### 04:55 — Learned execution paths as a cost lever
Once the execution path through a set of interfaces has been mapped, subsequent iterations — thousands of orders or claims — are processed with far less compute and much higher speed and accuracy. Learning the path once and replaying it is what converts a demo-grade agent into something that can run at enterprise volume economically.

### 05:19 — Computer use across every interface type
"Because not everything has an API," Narada ships computer-use agents intended to work through virtually any interface: legacy green-screen applications, browser-based portals and SaaS tools, and remote desktops accessed through Citrix. Crucially, this is not vision-only — wherever possible the agent also analyzes the underlying HTML and DOM to get the full context of the page, including hidden elements, before deciding what to click, type, or scroll.

### 06:11 — Demos: ERP operation and competitive pricing
The first demo shows Narada driving an internal ERP system through natural-language commands where APIs are limited, unit testing and validating as it goes, handling exceptions, and self-healing when configurations change. The second is a live customer use case: going across 23 different countries to inspect competitors' car models and extract every option and pricing detail so the customer can see how rivals price. Park notes these tasks take hundreds of steps and demand very high accuracy.

### 07:00 — Demo: 4,000 billing portals
The scaling demo covers a customer with 4,000 billing portals that must be operated through the UI because none support APIs. Narada first maps out and learns how to execute the flow through a given interface; once learned, it processes all subsequent iterations and variations with far less compute and much higher speed and accuracy.

### 07:59 — Call to action
Park closes with two offers. Enterprises with use cases in order processing, testing and validation, or invoice reconciliation are invited to talk — Narada delivers proofs of concept within days at no charge. Separately, independent builders working on their own agentic systems and frameworks are invited to use Narada's curated test environments and synthetic data to train and optimize their agents. Contact is david@narada.ai or info@narada.ai.

## Notable Quotes
- "These were not the simple co-pilot type tasks. Rather, most of the pain were in long horizon processes."
- "Conventional approaches to automation in these cases, like hard-coded scripts and bots, they're constantly breaking anytime something changes in the interface."
- "Because not everything has an API, we have very accurate computer use agents that can work through virtually any interface."
- "These tasks takes hundreds of steps and require super high accuracy."

## Concepts Introduced
- [[Long-Horizon Enterprise Workflow]] — a multi-step business process (ERP testing, reconciliation, invoice processing) spanning many systems, where failure anywhere derails the whole run.
- [[Computer Use Agent]] — an agent that drives software through its UI — vision plus HTML/DOM analysis, then clicking, typing, scrolling — when no API is available.
- [[LLM Compiler]] — an agentic planning and execution framework that decomposes long tasks into granular steps, enabling per-step testing, guardrails, and self-healing.
- [[Dynamic Agent Generation]] — synthesizing an environment-specific agent on the fly from a natural-language process description or a screen recording plus a mapped app configuration.
- [[Synthetic Training Grounds]] — curated test environments built from synthetic data that reproduce real-world agent failure modes so harnesses can be trained to recover from them.
- [[Learned Execution Path Replay]] — reusing an already-mapped path through an interface to run subsequent high-volume iterations with far less compute.
