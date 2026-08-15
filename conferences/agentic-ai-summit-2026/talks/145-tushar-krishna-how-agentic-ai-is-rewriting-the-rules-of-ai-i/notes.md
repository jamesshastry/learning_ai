---
type: Talk Notes
title: "How Agentic AI Is Rewriting the Rules of AI Infrastructure"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "145"
speaker: Tushar Krishna
session_type: talk
video: https://youtube.com/watch?v=gPj9UOnT2OI
tags: [ai-infrastructure, tokenomics, inference-serving, heterogeneous-hardware, benchmarking, full-stack-optimization, mlcommons]
timestamp: 2026-08-13T00:00:00Z
---

# How Agentic AI Is Rewriting the Rules of AI Infrastructure

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Tushar Krishna
**Video:** [YouTube](https://youtube.com/watch?v=gPj9UOnT2OI)

## TL;DR
A rapid closing talk arguing that today's inference serving stacks were designed for the chatbot era — one model at a time, static execution paths, independent requests, homogeneous GPU hardware — and that agentic workloads break every one of those assumptions. Two trends are treated as inevitable: dynamism (many models, tool calls, fluctuating demand, interdependent tasks, workflow-level optimization) and heavy heterogeneity (CPUs for everything that is not an LLM, plus increasingly specialized accelerators). With agentic workflows demanding 10-100x more computation than non-agentic ones, the software stack in the middle becomes the decisive lever on token efficiency. Krishna frames the resulting design space as trillions of cross-dependent choices spanning workload, model, software, and hardware, mapped against both end-to-end agent SLOs and infra-level objectives — a space where going wrong is near-inevitable and expensive. His answer is measurement first (Chakra with MLCommons, AstraSim) and then automated cross-stack optimization, which is what his new stealth company is building.

## Key Takeaways
- The industry has entered an era of "tokenomics," where AI workflows go in and tokens come out, measured as tokens per second, tokens per watt, and tokens per dollar.
- Existing inference serving stacks are chatbot-era artifacts: one model at a time, static execution paths, independent requests, kernel-level optimization, homogeneous GPU hardware.
- Agentic workloads introduce dynamism — many models, tool calls, fluctuating demand, interdependent tasks — which shifts optimization from the kernel to the workflow level.
- Heterogeneity is the second inevitable trend: heavy CPU use for non-LLM work plus specialized hardware tuned to particular parts of a task.
- Agentic workflows require 10-100x more computation than non-agentic ones (data point Krishna attributes to a Google talk the previous day), which raises the stakes on the software stack.
- The stack from workload through model, software, and hardware presents trillions of interdependent choices, pulled between end-to-end agent SLOs and infra-level data center objectives.
- With diverse SLOs and rapidly evolving components, picking wrong is close to inevitable, the probability of error is high, and the cost of error is higher still.
- "You can't optimize what you cannot measure" motivates years of academia-industry work on standardized APIs so benchmarks and tools interoperate.
- Two named outputs: **Chakra**, an MLCommons initiative and benchmarking methodology for distributed AI platforms, released a few weeks earlier at MLSys; and **AstraSim**, a simulation platform for distributed AI networks.
- The consistent finding across hyperscalers, hardware vendors, OEMs, and test vendors: only cross-stack optimization yields efficiency — optimizing parts of the stack does not work.
- Krishna has co-founded a stealth company (transcribed as "Froana") building an automated agent- and hardware-aware full-stack optimizer, already reporting large speedups over state-of-the-art inference frameworks.

## Detailed Notes

### 00:02 — Tokenomics and the stack in the middle
Speaking at the end of the session slot, Krishna opens on tokenomics: AI workflows are fed to AI systems and tokens come out, with the emergent metrics being tokens per second, tokens per watt, and tokens per dollar. In an ecosystem with a workflow on one end and hardware on the other, the software stack in between becomes the crucial determinant of token efficiency.

### 00:46 — Serving stacks built for chatbots
Most inference serving stacks in use today were built for the chatbot era. Their defining characteristics: they run roughly one model at a time, are optimized for static execution paths, assume each request is independent, invest heavily in kernel optimizations, and target primarily homogeneous hardware — GPUs.

### 01:07 — Trend one: dynamism
Agents break those assumptions. Krishna calls out many models in play, tool calls, dynamically fluctuating demand, interdependent tasks, and a shift toward workflow-level optimizations rather than per-request or per-kernel tuning.

### 01:33 — Trend two: heterogeneity, and the 10-100x compute jump
The second inevitable trend is heavy heterogeneity: substantial CPU use for anything that is not an LLM, plus a growing set of hardware specialized and optimized for particular parts of a task. He cites a data point from a Google talk the previous day — agentic workflows involve 10 to 100x more computation than non-agentic ones — as further evidence that the software stack matters more, not less.

### 02:08 — Trillions of choices, two sets of objectives
Demystifying the stack means recognizing choices and optimization opportunities at every layer, from workload down through the model layer, software, and hardware. Abstracted, the target is end-to-end service level objectives that reflect whatever the agent's application cares about, set against infra-level objectives for running data centers efficiently. The result is a cross-dependent space with trillions of choices, diverse SLOs, and components that keep changing — so choosing wrong is almost inevitable, with high probability and higher cost.

### 03:03 — Measurement first: Chakra and AstraSim
Invoking "you can't optimize what you cannot measure," Krishna describes years of academia-industry partnership work on understanding the end-to-end AI systems stack, and collaboration with benchmarking and standardization bodies to define APIs so benchmarks and tools are interchangeable. He highlights **Chakra**, an initiative started with MLCommons and released a few weeks prior at MLSys, a benchmarking methodology for distributed AI platforms; and **AstraSim**, a simulation platform for studying distributed AI networks.

### 03:57 — Cross-stack optimization and a new company
Across hyperscalers, hardware vendors, OEMs, and test vendors, one conclusion recurs: efficiency comes only from optimizing across the stack — partial optimization does not work. That premise underlies his newly started company, building an automated agent- and hardware-aware full-stack optimizer that is already showing large speedups over state-of-the-art inference frameworks. He notes more will follow when they come out of stealth, then closes the session.

## Notable Quotes
- "We've entered a new era of what's called tokenomics, where we essentially feed in AI workflows to our AI systems and out comes tokens."
- "A lot of the inference serving stacks that are out there today were really built for the chatbot era."
- "You have this cross-dependent space, trillions of choices, diverse SLOs, and rapidly evolving components within the stack... the chances of going wrong are actually very high and the cost of going wrong is even higher."
- "The only way to get efficiency is optimizing across the stack. Optimizing just parts of the stack will not work."

## Concepts Introduced
- [[Tokenomics]] — treating AI systems as workflow-in/token-out machines measured by tokens per second, per watt, and per dollar.
- [[Chatbot-Era Serving Stack]] — inference infrastructure assuming one model, static execution paths, independent requests, and homogeneous GPUs.
- [[Agentic Dynamism]] — many models, tool calls, fluctuating demand, and interdependent tasks that force workflow-level rather than kernel-level optimization.
- [[Hardware Heterogeneity]] — mixing CPUs and specialized accelerators alongside GPUs because different parts of an agentic task suit different silicon.
- [[Cross-Stack Optimization]] — jointly tuning workload, model, software, and hardware, since optimizing individual layers fails to deliver efficiency.
- [[Chakra]] — MLCommons benchmarking methodology for distributed AI platforms, released at MLSys.
- [[AstraSim]] — simulation platform for studying distributed AI networks.
