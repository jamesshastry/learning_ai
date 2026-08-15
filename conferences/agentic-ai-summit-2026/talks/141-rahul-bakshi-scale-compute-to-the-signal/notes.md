---
type: Talk Notes
title: "Scale Compute to the Signal"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "141"
speaker: Rahul Bakshi
speaker_org: Amazon
session_type: talk
video: https://youtube.com/watch?v=lTJfa_zud3I
tags: [edge-computing, custom-silicon, power-budgets, small-language-models, function-calling, wearables, hybrid-architectures, energy-efficiency]
timestamp: 2026-08-13T00:00:00Z
---

# Scale Compute to the Signal

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Rahul Bakshi (Amazon)
**Video:** [YouTube](https://youtube.com/watch?v=lTJfa_zud3I)

## TL;DR
Rahul Bakshi, who leads the applied science team building Amazon's custom silicon (the AZ3 generation that powers the Echo devices launched last fall), inverts the usual scaling question: instead of asking how to give agents more compute, he asks what happens when physics forbids more compute. Wearables sit at the hard end of that ceiling — a smartwatch, smart glasses, or ring has roughly 1 to 1.5 W to work with, and the constraint is biological, since human skin starts to burn above about 43 °C. He argues edge agents mostly do not need frontier intelligence, pointing to the Berkeley Function Calling Leaderboard where a small language model matched frontier-level performance on function-calling primitives, and to the fact that while the cost of transporting a bit over wireless has fallen manyfold in the last decade, the cost of the radio itself has not. The prescription is a three-tier power hierarchy — detect at the source, compute on device, escalate to data-center-class compute only for missing context or world knowledge — with "escalate only when the task calls for it" as the operating rule, and three calls to action: build a composable runtime that plans a power budget per request, extend benchmarks to measure joules per task, and push silicon resting power lower.

## Key Takeaways
- The asymmetry between edge and cloud power budgets is framed as the fertile ground for next-generation hybrid architectures, not merely a limitation.
- Wearable devices — smartwatches, smart glasses, rings — have roughly 1 to 1.5 W to work with, and the ceiling is biological: skin cannot tolerate more than ~43 °C without burning.
- Three tiers of edge power profile: signal processing at the source (tiny wake-word detectors, event cameras), on-device algorithms and tool-calling workflows a few orders of magnitude more expensive, and data-center-class compute a few orders beyond that.
- The operating rule across the whole talk: escalate only when the task calls for it.
- On the Berkeley Function Calling Leaderboard, a small language model matched frontier-level performance on function-calling tasks — generating JSON with the right functions, APIs, and parameters — showing a pathway to frontier-level intelligence on edge-scale devices for small, well-defined task sets.
- Cost per bit transported over wireless networks has fallen manyfold over the last decade, but the cost of the radio has not fallen by a comparable factor, so escalation is expensive in both energy and battery life.
- The cascaded wake-word-then-escalate loop has existed in Amazon, Apple, and Meta assistants for over a decade; what is missing is a composable runtime.
- Composable runtime example: for "what time is my flight, is it late?" the runtime should know not to power any perception sensors (cameras, microphones), just turn on the radio for an API call, then create a power budget and schedule function calling dynamically.
- Call to action for benchmarks: extend function-calling benchmarks to report joules per task, not just parameter count and accuracy — energy is an important frontier.
- Call to action for silicon developers: lower resting power to enable more efficient edge agents.

## Detailed Notes

### 00:02 — Framing: what if there is no more compute to give?
The speaker leads Amazon's applied science team responsible for custom silicon; the latest generation, AZ3, powered the Echo devices launched last fall. His work centers on edge compute, edge devices, and edge-scale processing. He opens by inverting the field's dominant question. The last few years have been spent asking how to get more compute to agents — a reasonable question, since more compute unlocks new capabilities — but he wants to ask instead what happens when physics forbids giving agents any more compute. A second theme runs alongside it: most edge agents do not require frontier-level intelligence, and interesting optimizations exist to fit real use cases inside tightly defined power budgets.

### 01:22 — The power ceiling and where it comes from
One lever for scaling is simply building more data centers, and every hyperscaler and new cloud is doing that. At the other end sits a real power ceiling, and the speaker uses wearable technology as the extreme case because the constraints bite hardest there. Any wearable computer — smartwatch, smart glasses, rings — typically has around 1 to 1.5 W to work with. The reason is biological rather than engineering: human skin cannot tolerate more than about 43 °C without burning and becoming very uncomfortable. That is a hard ceiling. He frames the resulting edge-cloud asymmetry not as a problem but as the fertile ground for innovation in next-generation hybrid architectures.

### 02:35 — Three tiers of edge power profile
Accepting the ceiling, execution on edge-scale devices falls into three power tiers. The lowest and most efficient tier processes signals where they originate — tiny wake-word detectors, event cameras — detecting at the source and burning minimal energy. The next tier asks what to do with that signal: running algorithms or tool-calling workflows still on the edge device, but a few orders of magnitude more compute and power. The top tier applies when the task needs context not present on the device or requires world knowledge, invoking data-center-class compute at another few orders of magnitude. The takeaway he draws is a single rule: escalate only when the task calls for it.

### 03:48 — Two lenses that reach the same conclusion
The first supporting observation comes from the Berkeley Function Calling Leaderboard, which tracks function-calling efficiency across models. Earlier this year a small language model matched frontier-level performance on the function-calling task — a benchmark of the primitives, checking that generated JSON contains the right functions, APIs, and parameters. The point is not that small models are universally sufficient but that for small, well-defined task sets there is a pathway to frontier-level intelligence on edge-scale devices. The second observation concerns communication economics: over the last decade the cost of transporting one bit of data across wireless networks has fallen manyfold, but the cost of the radio has not fallen by a similar factor. Both data points argue for the same partitioning — escalation to the next tier is expensive in energy and battery life, and should happen only when necessary.

### 05:19 — Opportunity: the composable runtime
The cascaded loop has been well established for more than a decade: assistants from Amazon, Apple, and Meta detect wake words and escalate only as needed. What is missing, and the speaker's primary call to action for the audience, is a composable runtime. He illustrates with a request: "What time is my flight? Is it late?" A runtime with the intelligence to reason about resource requirements would recognize that this needs no perception sensors at all — no cameras, no microphones — only the radio and an API call. From that determination a power budget can be created and the function calling given a dynamic schedule appropriate to that budget.

### 06:24 — Benchmarks and silicon
Two further calls to action close the talk. Benchmarks are an area with room to improve, and Berkeley is described as fertile ground given it already hosts the function-calling benchmark; the opportunity is to extend such benchmarks to include joules per task rather than only parameter counts and accuracy, since energy is an important frontier. Finally, addressing silicon developers in the audience, he recommends pushing the frontier of resting power downward so that more efficient edge agents become buildable.

## Notable Quotes
- "What if there wasn't more compute to give to our agents because of physics limitations."
- "Human skin cannot tolerate more than 43° C of heat without starting getting burned."
- "The takeaway is escalate only when the task calls for it."
- "There's an opportunity to extend those to also include joules per task, not just number of parameters and accuracy."

## Concepts Introduced
- [[Edge Power Ceiling]] — The hard ~1–1.5 W budget of wearable computers, set by the ~43 °C thermal tolerance of human skin rather than by engineering.
- [[Three-Tier Edge Power Profile]] — Signal detection at the source, on-device algorithms and tool calling, and data-center-class escalation, each roughly orders of magnitude apart in energy.
- [[Escalate Only When Necessary]] — The partitioning rule that a task should climb to a more expensive compute tier only when it genuinely requires context or world knowledge absent locally.
- [[Composable Runtime]] — A missing runtime layer that infers which sensors and resources a request actually needs, forms a power budget, and dynamically schedules function calling within it.
- [[Joules Per Task]] — A proposed benchmark metric adding energy cost alongside accuracy and parameter count.
- [[Berkeley Function Calling Leaderboard]] — Benchmark of function-calling primitives on which a small language model matched frontier-model performance.
- [[Radio Cost Asymmetry]] — The observation that per-bit wireless transport cost has fallen manyfold while radio cost has not, making escalation off-device expensive.

