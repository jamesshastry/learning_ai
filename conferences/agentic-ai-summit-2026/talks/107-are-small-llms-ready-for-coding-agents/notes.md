---
type: Talk Notes
title: "Are Small LLMs Ready for Coding Agents?"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "107"
speaker: Denis Akhiyarov
session_type: talk
video: https://youtube.com/watch?v=N1XoiJGyNpM
tags: [small-language-models, coding-agents, local-inference, agent-harness, context-minimization, verification-loop, open-source]
timestamp: 2026-08-13T00:00:00Z
---

# Are Small LLMs Ready for Coding Agents?

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Denis Akhiyarov
**Video:** [YouTube](https://youtube.com/watch?v=N1XoiJGyNpM)

## TL;DR
Motivated by being unproductive on a transatlantic flight without a coding agent, the speaker built and open-sourced "Ask Me," a deliberately minimal local coding-agent harness (a single file, originally ~1,000 lines, now close to 2K) designed around three principles: minimize the context handed to a small local LLM, take very small actions and verify each one immediately, and minimize reasoning except on recovery loops. Evaluated across a few hundred smoke tests plus realistic feature-building tasks on two model families (Qwen 3.6 and Gemma 4), the agent passes most but not all tests — small models can do most of the coding work but consistently fail at closing the observe-diagnose-fix verification loop. The takeaway is that a large harness like Codex or Claude Code is not required to get useful agentic coding out of small models locally; Ask Me is smaller than both PyHarness and OpenHands while remaining functional, though still a work in progress.

## Key Takeaways
- The project originated from a concrete pain point: being disconnected from the internet on a transatlantic flight and therefore unable to use a cloud coding agent, prompting the question of whether a local LLM on a MacBook can handle realistic agentic coding tasks.
- "Ask Me" is built on three design ideas: (1) minimize context passed to the small LLM, because small local models degrade with large contexts; (2) perform very small actions and immediately verify each one; (3) minimize reasoning, using it only in recovery loops when things go wrong.
- The harness is deliberately tiny — one file, formerly ~1,000 lines of code, now close to 2K lines — and is open-sourced along with the presentation in the same repo.
- A worked failure example: asked to write, compile, and run a hello-world program with Qwen 3.6, the model compiled into a temporary directory but needed to execute from another directory. Recognizing this class of state/environment mismatch is much harder for smaller LLMs, motivating tiny verified steps.
- Smoke testing spanned a few hundred tests across two model families, Gemma 4 and Qwen; everything worked except one Qwen model. This was a sanity check rather than the real evaluation.
- On realistic tasks — actually building features for an app — the agents did most of the work but failed to verify their own output and complete the full observe-then-fix loop, so they pass most but not all tests. The pattern held for both Qwen 3.6 and Gemma 4.
- Evaluation was run through OpenRouter rather than locally, because local runs would take too long and the speaker's MacBook has limited memory — a practical caveat on the "runs locally" claim.
- Comparison points: PyHarness, described as the most minimal harness currently in use and much more efficient than Codex or Claude Code, plus OpenHands. Ask Me is smaller than both, targeting very small LLMs running locally.

## Detailed Notes

### 00:02 — Motivation: coding offline on a transatlantic flight
The talk opens as a personal story. A few months before the summit, the speaker was flying transatlantic and realized that as an AI scientist he becomes very inefficient without a coding agent while disconnected from the internet. That gap prompted the idea of developing his own local coding agent to test whether a local LLM running on a MacBook could handle realistic agentic coding tasks. The resulting project has been recently open-sourced, with the repo also hosting the presentation itself.

### 00:59 — Three design principles behind "Ask Me"
The agent, called Ask Me, "does one small thing at a time." It is designed around three key ideas. First, minimize the context passed to the small LLM, since small language models running locally are not good at handling large contexts. Second, take very small actions and immediately verify each action rather than batching work. Third, minimize reasoning as much as possible, invoking it only on recovery loops when something has already gone wrong. These constraints define the harness's whole shape.

### 01:49 — Why small steps: the hello-world compile/execute failure
A concrete example illustrates the need for step-level verification. Given a small LLM (Qwen 3.6) and a task to create a hello-world program, compile it, and run it, the run fails: the model compiled into a temporary directory but needed to execute from another directory. Situations like this — where the failure is an environmental or state mismatch rather than a code error — are much harder for smaller LLMs to recognize on their own, which is precisely why changes must be tiny and verified one at a time.

### 02:29 — The minimal loop and its implementation size
Around this idea the speaker built a very minimal loop. Ask Me is just one file; it used to be 1,000 lines of code and is now close to 2K lines. The operating principle restated: minimize the number of big planning steps, take smaller steps instead, and only go back when things go wrong.

### 03:00 — Smoke tests across Gemma 4 and Qwen
Evaluation began with a few hundred smoke tests across two families of LLMs, Gemma 4 and Qwen. The result is that it works across the board except for one Qwen model. This stage was explicitly framed as a sanity check that the harness is usable at all, not as evidence of task competence.

### 03:25 — Realistic tasks: capable at coding, weak at verification
The next stage ran realistic tasks — actually building features for an app. The finding is that these agents can do most of the work, but they fail to verify their own work and to run the full loop of observing what happened, going back, and solving it. Consequently the agent passes most of the tests for developing an app but not all of them, and the same story holds across both Qwen 3.6 and Gemma 4. For the record, this evaluation was run on OpenRouter rather than locally, because running it locally would take ages and the speaker's MacBook has limited memory.

### 04:28 — Conclusion and comparison against existing harnesses
The overall claim is that a small agent running locally with a minimal harness can work with a very small LLM, and does not require a large codebase like Codex or Claude Code. Results and mechanics are available in the repo. The speaker also gives shout-outs to prior art he compared against: PyHarness, which he calls the most minimal harness people currently use and much more efficient than Codex or Claude Code, and OpenHands. Ask Me is even smaller than both of those for working with very, very small LLMs locally. He closes by noting it is still work in progress with a lot of remaining issues, and invites feedback and questions.

## Notable Quotes
- "as a I scientist I can be very inefficient without a coding agent while disconnected from internet."
- "this agent is called Ask Me. And it does one small thing at a time."
- "we minimize the reasoning as much as possible. Only use it on recovery loops when things go wrong."
- "the issue is that they fail to verify their work and have this full loop, you know, observe what happens, go back and solve it."

## Concepts Introduced
- [[Ask Me]] — A single-file, ~2K-line minimal coding-agent harness built for very small LLMs running locally.
- [[Context Minimization for Small LLMs]] — Deliberately restricting the context handed to a small model, since small local LLMs degrade when given large contexts.
- [[Small-Step Verified Action Loop]] — Taking one tiny action at a time and immediately verifying it, instead of large planning steps.
- [[Reasoning Only on Recovery]] — Suppressing model reasoning by default and enabling it only in recovery loops after a failure.
- [[Self-Verification Gap]] — The observed failure mode where small-model agents produce most of the code but cannot observe, diagnose, and fix their own failures.
- [[Minimal Agent Harness]] — The class of stripped-down agent scaffolds (PyHarness, OpenHands, Ask Me) that contrast with large systems like Codex and Claude Code.
