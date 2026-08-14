---
type: Talk Notes
title: "LabOS: The AI XR Co-Scientist That Sees and Works With Humans"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "67"
speaker: Mengdi Wang
speaker_org: Princeton
track: nexus
session_type: talk
video: https://youtube.com/watch?v=JgUd7wxwKAM
tags: [ai-for-science, verification-bottleneck, embodied-agents, xr-smart-glasses, lab-automation, reproducibility, multimodal-agents, self-driving-labs]
timestamp: 2026-08-13T00:00:00Z
---

# LabOS: The AI XR Co-Scientist That Sees and Works With Humans

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Mengdi Wang (Princeton)
**Video:** [YouTube](https://youtube.com/watch?v=JgUd7wxwKAM)

## TL;DR
Mengdi Wang argues that the binding constraint on AI-for-science is not hypothesis generation or simulation but *physical verification*: the wet lab and clean room have no checkpoints, no logs, and no way to backtrack, so 70% of biomedical papers are not reproducible by others and 50% are not reproducible even by their own authors. Because AI is flooding the literature (40,000 NeurIPS submissions) without speeding up validation, the signal-to-noise ratio of science is getting worse, not better — "with AI, science is actually getting slower." Her answer is to turn every scientific lab into a verifiable environment: LabOS, a multimodal reasoning agent that sits behind smart glasses, makes every physical action and state change in a lab observable, streamable, and reasonable-over by AI. Demos include an undergrad intern performing advanced genome engineering on day one with LabOS guidance, and an end-to-end robotic nanofabrication lab at Princeton Quantum Institute that compresses three months of graphene device work into one week and is being exposed as an API anyone can submit jobs to.

## Key Takeaways
- Verification, not hypothesis generation or computation, is the bottleneck for scaling AI in science — which is why so many labs and startups are racing to build trace data and RL environments.
- Survey data cited: 70% of biomedical research papers are not reproducible by others; 50% are not reproducible by the same authors. The pattern holds across chemistry, biology, physics, and earth/environmental science.
- The root cause is structural: physical experimentation has no checkpoints (unlike model training), no logs, and no way to backtrack or debug a failed run the way you would debug an agent workflow.
- More AI-generated papers plus unchanged validation throughput yields a worse signal-to-noise ratio — a colleague's blog concluded that AI is making science *slower*.
- LabOS is an "AI XR agent": multimodal reasoning hidden behind smart glasses, making every action and state change in the lab observable to AI, with multi-tier streaming so the AI can catch errors, digitize workflows, troubleshoot, and hint in real time.
- Demonstrated capability transfer: an undergrad intern visiting from India performed advanced genome engineering experiments essentially on day one with LabOS assistance.
- A separate end-to-end mini robotic lab, built with Princeton Quantum Institute, automates nanofabrication of one-atom-thin graphene devices — measurement, fabrication, tape-out, and microscopic imaging all done by robot.
- That system cuts work that took physics graduate students three months down to one week, and is being released as an API so anyone can submit a job to reproduce an experiment or test a new hypothesis.
- The stated design goal is generality across scientific domains: biology labs, chemistry labs, clean rooms, and nano facilities, with humans working side by side with robots.

## Detailed Notes

### 00:02 — Verification as the missing stage
Wang frames scientific research as three stages: hypothesize (models that think, reason, dig deeply), computation (surrogate models that simulate and screen candidates), and validation/verification. The first two are where the digital-agent progress showcased earlier in the session lands; the third has become the bottleneck for scaling any AI model. She notes that the industry's current answer — many AI companies and startups actively building trace data and new RL environments — reflects a shared belief that AI scales as fast as environments and verification scale. But in science, she says, this is "damn hard."

### 01:08 — The reproducibility numbers
She poses the question to the audience: what fraction of Nature papers are reproducible? Guesses of 5% and 30% come back. The survey figure she cites is that 70% of biomedical research papers are not reproducible by others, and 50% are not reproducible even by the same authors — a pattern that holds across chemistry, biology, physics, and earth/environmental science.

### 01:58 — Why physical experiments can't be debugged
The diagnosis is infrastructural rather than cultural. When someone runs an experiment at a bench or in a clean room, there is no way to backtrack the way an agent workflow backtracks; there are no checkpoints (we have them for model training, not for physical experimentation); and there is no log to inspect in order to debug the run or improve the harness. Without observability there is no error attribution, and without error attribution there is no reproducibility.

### 02:49 — AI is making science slower
Wang cites a colleague's recent blog post whose conclusion is that with AI, science is getting *slower*, not faster. Her reasoning: the most recent NeurIPS cycle drew roughly 40,000 submissions, so there are simply too many papers, while verification — the step that actually produces new knowledge and new information — has not sped up. More papers and more agents therefore mean a worse signal-to-noise ratio, and it becomes harder to extract useful information amid AI-generated content.

### 03:33 — The asymmetry
Returning to the verification problem, she contrasts the two ends of the pipeline. On one side, frontier labs and startups have shipped multiple AI co-scientists capable of proposing millions of novel hypotheses. On the other, human scientists devote years of career time at the bench and in clean rooms, spending months to years to validate a single hypothesis, in a workflow that remains error-prone despite their best efforts. Something critical is missing between the two, and that gap is the build target.

### 04:58 — LabOS: an AI XR agent behind smart glasses
LabOS is described as "a simple gadget" — an AI XR agent, a multimodal reasoning system that hides behind smart glasses. The design intent is that every single action and every state change in a scientific lab becomes observable by AI, and that multi-tier streaming systems can be built on top of that observability. The AI can then assist human researchers in real time: catching errors, digitizing physical workflows, troubleshooting, and providing guidance and hints when something doesn't work. The demonstration is an undergraduate intern visiting from India who, with LabOS, performs advanced genome engineering experiments essentially on day one.

### 06:02 — Robotic nanofabrication at Princeton Quantum Institute
The second system, emphasized as real footage rather than animation, is an end-to-end mini robotic lab built with colleagues at Princeton Quantum Institute for automating nanofabrication of one-atom-thin graphene devices. A multimodal agent runs the self-directed research loop inside the computer, while the robot performs measurements, fabrication, tape-out, and all microscopic imaging. Work that previously took physics graduate students three months now takes one week, and the system is being released as an API so anyone can submit a job to reproduce the experiment or test new hypotheses in that lab.

### 07:04 — Piloting and generalization
Wang closes on the LabOS pilot: a system where human researchers work side by side with robots, every physical workflow is digitized, and every trace is collected and reasoned over by the AI. The ambition is cross-domain generalization — biology labs, chemistry labs, clean rooms, and nano facilities — enabling verifiable experimentation at scale.

## Notable Quotes
- "It turns out that verification has become the major bottleneck for scaling any AI models."
- "70% of biomedical research papers are not reproducible by others and 50% are not even reproducible by the same authors."
- "I mean in training models we have checkpoints but there's no checkpoints in physical experimentation."
- "How do we turn every scientific lab into a verifiable environment?"

## Concepts Introduced
- [[Verification Bottleneck in AI for Science]] — the claim that physical validation, not hypothesis generation or simulation, is what limits the scaling of AI-driven science.
- [[Verifiable Lab Environment]] — a physical lab instrumented so that every action and state change is observed, logged, and checkpointed like an RL environment.
- [[LabOS]] — a multimodal AI XR agent running behind smart glasses that observes lab work in real time and coaches, error-checks, and digitizes it.
- [[Robotic Nanofabrication Lab]] — an end-to-end mini robotic lab that autonomously fabricates and measures one-atom-thin graphene devices and is exposed as a job-submission API.
- [[Scientific Reproducibility Crisis]] — the empirical finding that most biomedical papers cannot be reproduced by others or by their own authors, attributed here to missing experimental observability.
