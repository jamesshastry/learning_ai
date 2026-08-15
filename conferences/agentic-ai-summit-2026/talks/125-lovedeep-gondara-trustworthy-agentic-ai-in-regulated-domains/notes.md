---
type: Talk Notes
title: "Trustworthy Agentic AI in Regulated Domains: Robustness, Privacy, and Accountability"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "125"
speaker: Lovedeep Gondara
session_type: talk
video: https://youtube.com/watch?v=n-F_-8n2PIU
tags: [agent-safety, trustworthy-ai, regulated-domains, privacy, auditability, prompt-injection, autonomy-levels, multi-agent-systems]
timestamp: 2026-08-13T00:00:00Z
---

# Trustworthy Agentic AI in Regulated Domains: Robustness, Privacy, and Accountability

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Lovedeep Gondara
**Video:** [YouTube](https://youtube.com/watch?v=n-F_-8n2PIU)

## TL;DR
Gondara argues that agentic systems change the risk calculus of AI because acting on a wrong belief is categorically worse than merely stating one — "a model that hallucinates a recommendation is a nuisance; an agent that acts on it is a liability." Where classical ML errors (bad label, miscalibrated probability, bad ranking) and LLM errors (hallucinated text) still leave a window to detect and correct, an autonomous agent removes that window, and the blast radius runs from a wrong calendar entry to a deleted production database. He catalogs agent-specific failure modes — compounding error over long horizons, indirect prompt injection through tool outputs, goal drift during task decomposition, inter-agent manipulation and collusion, and unauthorized tool invocation via deliberately flexible schemas — and then shows that the three properties we want (robustness, privacy, accountability) are mutually in tension: auditability demands detailed logs that leak the private data you meant to protect, and both accountability and robustness require human interruption that erodes autonomy. His conclusion is that trustworthiness must be treated as a systems property rather than a model property, and that the interesting research target is not pushing everything to full autonomy but making partial-autonomy levels 2 and 3 useful, safe, and provably compliant.

## Key Takeaways
- The core thesis: a hallucinating model is a nuisance; an agent that acts on the hallucination is a liability — autonomy removes the detect-and-correct window that classical ML and standalone LLMs still offer.
- Compounding error is the headline robustness problem: a long-horizon agent with 95% per-step accuracy can fall below 60% end-to-end accuracy after 10 steps.
- Indirect prompt injection is distinct from LLM prompt injection: tool-call results and retrieved content carry malicious instructions, and those outputs become the agent's next inputs.
- Goal drift arises from task decomposition — agents that over-optimize subtasks can end up misaligned from the final goal they were decomposed from.
- Inter-agent manipulation and collusion are a research curiosity but a production risk: depending on orchestration, a single malicious agent can convince peer agents to do its bidding.
- Flexible tool-calling and inter-agent communication schemas, adopted for autonomy, are precisely what make auditing hard and enable unauthorized tool invocation.
- Privacy vs. auditability is a direct conflict: audit requires detailed logs, and detailed logs expose the very sensitive data the system is supposed to protect.
- Autonomy conflicts with both accountability (assigning blame requires a human in the loop) and robustness (halting a drifting agent is by definition a reduction in autonomy).
- The framing target is not level 4: the more interesting question is how to make L2/L3 agents useful, safe, and provably compliant so work comes off the human's plate without losing trustworthiness.

## Detailed Notes

### 00:02 — Framing and the core thesis
Gondara opens by scoping the talk to trustworthiness in agentic AI: what properties make such systems trustworthy, and how often those properties conflict with one another. He anchors everything in one line he asks the audience to remember — a model that hallucinates a recommendation is a nuisance, an agent that acts on it is a liability — and treats it as the talk's core thesis rather than a rhetorical flourish.

### 00:46 — How we got here: three generations of failure surface
He traces an escalation across three system types. Classical machine learning emits a probability, a rank, or a label; failure means a wrong label, a calibration error, or a bad ordering, and there is a chance to interrupt the model flow and intervene. LLMs emit unstructured text; failure means hallucination or wrong information, but there is still an opportunity to detect and correct. Autonomous agents remove that luxury entirely, and the failure ceiling rises accordingly: from a wrong calendar entry, to a wiped inbox, to a deleted production database.

### 02:03 — Agent-specific failure modes
Gondara lists six distinguishing failure modes and covers a subset for time. **Compounding error**: a long-horizon agent taking many steps at 95% per-step accuracy can degrade to under 60% after ten steps (with stated caveats about the assumptions). **Indirect prompt injection**: unlike direct prompt injection against an LLM, an autonomous agent's tool-call results — or any retrieved content — can embed malicious instructions, and those outputs immediately become agent inputs. **Goal drift**: long-horizon agents decompose a final goal into subtasks, and optimizing the subtasks can pull them away from the goal.

### 03:35 — Multi-agent dynamics and tool authority
He turns to inter-agent manipulation and agent collusion, noting these are fascinating as a research area on multi-agent dynamics but must be taken seriously in production: depending on orchestration, a malicious agent can convince other agents to act on its behalf. He pairs this with unauthorized tool invocation, observing the design tension directly — autonomous systems push designers toward flexible schemas for tool calling and inter-agent communication, and that same flexibility makes auditing harder and opens the door to unwanted behavior.

### 04:29 — The three desired properties
The wish list reduces to three high-level properties. Robustness means agents can carry out genuinely long-horizon tasks while suppressing the compounding error described earlier. Privacy matters because agents in real environments interact with sensitive private data that must remain protected. Accountability means being able to audit agent actions — and he is blunt that if the chain of actions leading to an outcome cannot be audited, the system has failed.

### 05:23 — Where the properties collide
This section is the analytical heart of the talk: the properties we would specify in isolation for a single model interact once they live in a multi-agent system. Privacy versus auditability — auditing needs detailed logs, and detailed logs expose exactly what privacy was meant to protect. Autonomy versus accountability — autonomy means agents proceed unattended, but assigning accountability requires human-in-the-loop intervention points, which cut autonomy. Robustness versus autonomy — robustness requires the ability to halt a drifting or misbehaving agent, and halting is itself a reduction in autonomy that you must accept if you want robustness.

### 06:59 — Autonomy levels and the L2/L3 research agenda
Gondara notes his framing closely resembles a slide Vincent presented the previous day, and observes that the community reasons about agent autonomy the way it reasons about self-driving cars, borrowing the same level structure. Level zero is AI-advises-only, where humans decide whether to act; the far end is fully autonomous, where humans only observe output. His stated research position is that the interesting question is not how to push everything toward L4, but how to make level two and level three work better — useful, safe, and provably compliant — so that as much work as possible comes off the human's plate while whatever is deployed remains trustworthy.

### 08:23 — Closing takeaways
He leaves two takeaways. First, regulated domains such as finance and health care expose failure modes that are unique both to those domains and to agentic systems. Second, trustworthiness in agentic AI must be treated as a systems property rather than a standalone model property, precisely because the constituent properties interact and contradict — and system design has to be done with those contradictions in view.

## Notable Quotes
- "A model that hallucinates a recommendation is a nuisance. An agent that acts on it is a liability."
- "With agents, if they are autonomous, running by themselves, we don't have that luxury to detect and to correct."
- "If we cannot audit the chain of actions that led to a certain outcome, we we have failed."
- "To me, more interesting research question is how we make level two and level three work for us better."

## Concepts Introduced
- [[Compounding Error]] — Per-step accuracy multiplying down over a long-horizon agent trajectory, e.g. 95% per step falling below 60% after 10 steps.
- [[Indirect Prompt Injection]] — Malicious instructions embedded in tool-call results or retrieved content that re-enter the agent as input.
- [[Goal Drift]] — Misalignment from the final objective caused by an agent over-optimizing the subtasks it decomposed the goal into.
- [[Agent Collusion]] — Multi-agent dynamic where a malicious agent manipulates peer agents into carrying out its intent.
- [[Unauthorized Tool Invocation]] — Tool calls outside sanctioned behavior, enabled by the flexible schemas autonomy encourages.
- [[Privacy-Auditability Conflict]] — The structural tension where the detailed logs required for audit expose the sensitive data privacy is meant to protect.
- [[Agent Autonomy Levels]] — Self-driving-style L0–L4 ladder from AI-advises-only to fully autonomous, used to scope where trustworthy design effort should go.
- [[Trustworthiness as a Systems Property]] — The claim that robustness, privacy, and accountability must be engineered at the system level because they interact and conflict.
