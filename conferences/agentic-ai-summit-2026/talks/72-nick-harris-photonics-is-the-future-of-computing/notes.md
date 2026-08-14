---
type: Talk Notes
title: "Photonics Is the Future of Computing"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "72"
speaker: Nick Harris
speaker_org: Lightmatter
track: compass
session_type: talk
video: https://youtube.com/watch?v=3RfynkHV_XA
tags: [photonics, interconnect, ai-infrastructure, strong-scaling, datacenter-power, gpu-networking, optical-computing, hardware]
timestamp: 2026-08-13T00:00:00Z
---

# Photonics Is the Future of Computing

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Nick Harris (Lightmatter)
**Video:** [YouTube](https://youtube.com/watch?v=3RfynkHV_XA)

## TL;DR
Nick Harris argues that the exponential growth in AI task horizons — frontier models can now run roughly 24 hours on a complex task with a 50% completion rate — is driving a data-center build-out whose power demand will outrun US grid growth, and that the binding constraint on continuing that curve is not compute but interconnect. Lightmatter builds photonic interconnects that link GPUs and XPUs with light: 1.6 Tb/s per optical fiber and a 114 Tb/s chip (the M1000), against a state of the art of roughly 0.2 Tb/s per fiber and 10 Tb/s per device. The goal is to approximate a "perfect interconnect" — zero latency, infinite bandwidth — so that a thousand chips behave as one strong-scaling machine, which he claims yields 3x faster time-to-train, 3x prefill, and 11x decode interactivity on the same GPU count. He expects the first 1,000-GPU single-brain systems within two years, and stresses that reliability across ~10 million optical links is as hard a problem as raw speed.

## Key Takeaways
- AI task run-time — the horizon over which a model has a 50% chance of completing a complex task — is growing exponentially and now sits around 24 hours, with no saturation visible in the data.
- Frontier AI power consumption is on a curve that will "smash through" the few-percent-per-year growth of the US energy grid; gigawatt-scale data centers imply ten 100 MW nuclear reactors each.
- Scale intuition offered: a house is a few kilowatts, a rack is approaching a megawatt, and a thousand racks is a gigawatt — an AI data center can rival New York City's ~7 GW.
- Interconnect, not compute density, is framed as the principal challenge in scaling agentic AI workloads.
- Lightmatter's fibers carry 1.6 Tb/s each (state of the art ~0.2 Tb/s); its M1000 chip moves 114 Tb/s (state of the art ~10 Tb/s) — roughly 10x on multiple axes at once.
- Claimed workload impact from photonic interconnect at fixed GPU count: 3x faster time-to-train, 3x prefill, 11x decode interactivity (tokens/sec/user).
- The target is strong scaling — most AI workloads are not embarrassingly parallel and need synchronization, so at the limit of zero latency and infinite bandwidth GPUs meters apart become indistinguishable from one chip.
- Harris predicts the first systems of 1,000 GPUs/XPUs acting as a single giant accelerator within two years.
- Reliability is a first-class problem: 100,000 GPUs implies ~10 million links, any one of which can freeze a training run; Lightmatter runs entire validation data centers with hundreds to thousands of platforms to prove link stability.

## Detailed Notes

### 00:02 — Framing: the AI build-out
Harris opens with a ten-minute brief on Lightmatter and the macro picture. Agentic AI workloads are driving a massive physical build-out: data centers in Texas and British Columbia consuming as much power as the largest cities on Earth. He anchors the number — New York City draws something like 7 gigawatts, and that is on track to be an average Abilene, Texas data center. The rhetorical question he sets up is why anyone would build objects with roughly 100x the energy density of a city.

### 01:10 — Why: exponentially growing task horizons
The answer is capability. Plotting AI model run-time — how long a model can work on a complex task and still have a 50% chance of completing it — shows exponential growth, now reaching roughly 24 hours. Harris notes he knows no human who can work 24 hours straight with a coin-flip chance of solving a hard technical problem. Critically, he sees no saturation in the data, so models will keep taking on longer-horizon problems in a single shot. This compression of valuable human work is what justifies the energy, the buildings, the GPUs, and the custom AI ASICs.

### 02:26 — The power wall
Lightmatter tracks frontier AI model power consumption against US grid growth. Grid capacity comes online at a few percent per year; the AI curve blows past it. Nuclear is part of the answer — ten 100 MW reactors per gigawatt data center — but Harris asks the audience to sit with what a gigawatt means: a house is a few kilowatts, a rack is starting to reach a megawatt, a thousand racks is a gigawatt, and the lecture room they are in could hold a few hundred racks. The question becomes how to close the gap so AI can stay on its progress curve.

### 03:34 — Interconnect is the bottleneck
His thesis, presented as a conclusion rather than derived from first principles given the time limit: how GPUs and XPUs communicate is the principal challenge in enabling the agentic AI roadmap. Lightmatter's answer is to connect chips with light. Single waveguides carry 1.6 terabits per second per optical fiber — he translates this as 1,600 homes' worth of bandwidth in one fiber. The payoff at constant GPU count is 3x faster time to train, meaning a training job finishes in a third of the time and two more model versions fit into the same month, plus 3x on prefill and 11x on decode interactivity measured as tokens per second per user.

### 04:56 — Strong scaling: many chips as a single brain
The deeper goal is building gigantic systems that behave as one brain — strong scaling systems in CS terms. Naively, two chips should give two units of performance and a thousand chips a thousand, but most workloads are not embarrassingly parallel: they require synchronization and shared state. The limit case for making a thousand chips act like one is zero communication latency and infinite bandwidth, at which point there is no meaningful difference between GPUs sitting many meters apart and transistors on the same die.

### 05:55 — Hardware numbers and the two-year horizon
Lightmatter already has chips at 114 Tb/s against a state of the art near 10 Tb/s, and fibers at 1.6 Tb/s against 0.2 Tb/s — "10 X's all over the place." The company frames this as approximating the perfect interconnect and hence a perfectly strong-scaling supercomputer. Harris forecasts that over the next two years the first systems of 1,000 GPUs or XPUs acting as a single giant accelerator will appear, and that these will deliver the training and inference results he cited.

### 06:37 — The M1000
He shows the M1000, which he calls the fastest optical communication device in the world at 114 Tb/s, with optical fibers entering top and bottom. Each fiber moves 1.6 Tb/s (1,600 houses), so the chip as a whole moves the equivalent of 114,000 houses' worth of bandwidth. For external calibration: the transatlantic cables connecting North America to Europe total about 200 terabits — less than two of these chips.

### 07:19 — Racks, reliability, and validation data centers
A single M1000 rack carries several petabits per second of I/O, which Harris equates to the entire world's internet traffic in one rack. He closes on reliability as the underappreciated scaling problem: 100,000 GPUs in a data center implies about 10 million interconnections, and any error among them can freeze a training run or crash an inference workload. Lightmatter therefore builds out entire validation data centers, operating hundreds to thousands of platforms to prove they will not crash while moving intercontinental-internet-scale data.

## Notable Quotes
- "I don't know anybody who can work for 24 hours nonstop and have a 50% chance at solving a hard technical problem."
- "It enables you to build gigantic computer systems that behave as a single brain."
- "If you had zero latency and infinite bandwidth, well, there's really no difference between these GPUs that are many meters away."
- "The cables that connect North America to Europe are about 200 terabits. That's less than two of these chips."

## Concepts Introduced
- [[Photonic Interconnect]] — using light in waveguides and optical fibers, rather than electrical links, to move data between compute chips.
- [[Strong Scaling]] — the regime where adding chips yields proportional performance on a workload that is not embarrassingly parallel, requiring synchronization and shared state.
- [[Perfect Interconnect]] — the limiting ideal of zero latency and infinite bandwidth, under which physically separated GPUs are indistinguishable from a single chip.
- [[M1000]] — Lightmatter's optical communication chip, 114 Tb/s aggregate over 1.6 Tb/s fibers.
- [[AI Task Time Horizon]] — the length of task a model can complete with 50% success probability, used as the capability metric driving infrastructure demand.
- [[Prefill and Decode]] — the two phases of LLM inference, improved 3x and 11x respectively by faster interconnect in Lightmatter's results.
- [[Interconnect Reliability]] — the requirement that the ~10 million links in a 100,000-GPU cluster be error-free, since any failure stalls training or inference.
