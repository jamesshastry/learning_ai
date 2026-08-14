---
type: Talk Notes
title: "Enterprise AI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "32"
speaker: Adarsh Hiremath
speaker_org: Mercor
track: plenary
session_type: talk
video: https://youtube.com/watch?v=SJgp8-c35Zg
tags: [enterprise-ai, evals, agentic-benchmarks, human-expert-data, post-training, agent-deployment, apex-benchmark]
timestamp: 2026-08-13T00:00:00Z
---

# Enterprise AI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Adarsh Hiremath (Mercor)
**Video:** [YouTube](https://youtube.com/watch?v=SJgp8-c35Zg)

## TL;DR
Mercor's co-CEO argues that every layer of the AI stack — frontier labs, "neo labs," applied-layer startups like Harvey and Cursor, and ordinary enterprises — now wants to own its own intelligence, and that all of them need the same two things: training data and evals. Most enterprise AI projects never reach production because teams guess at where to deploy agents, speculate on behavior, and then "improve" based on anecdotal failures, with no way to measure ground truth. The proposed alternative is an eval-driven approach built on the five-part scaffolding Mercor uses for its APEX frontier benchmark: task, trajectory, artifact, world/context, and rubric-or-verifier. That same scaffolding gives full observability over a deployed agent, turns eval coverage into a systematic map of where agents create value, feeds continuous learning by triaging failures back into skills files and post-training, and produces data valuable enough that enterprises can monetize it back to the foundation model labs.

## Key Takeaways
- Mercor began by selling expert data to AI labs; the shift was from image-level annotation ("is there a stop sign") to deep domain expertise in engineering, medicine, and law, structured for the agentic paradigm as RL environments and gyms.
- The company's main focus in 2026 is enterprise, not labs — because labs, neo labs, applied-layer companies (Harvey, Cursor), and ordinary enterprises all need fundamentally the same offering in training and evals.
- Two routes to "owning your intelligence": train your own model (Cursor's Composer, fine-tuned on Cursor's own data and infrastructure) or adopt a frontier model and engineer a harness around it. Both require a really good eval.
- Most enterprise AI use cases never reach production because there is no way to measure ground truth or success — the default loop is guess where to start, speculate on agent behavior, deploy, assume it works, then fix anecdotally observed failures.
- An agentic eval has five components: the task, the trajectory (the agent's reasoning and tool calls), the artifact it produces, the world/context it traverses, and a rubric or verifier.
- Worked example: an investment banking merger-model update — task = update the merger model; trajectory = find the model, update deal terms, build tables; artifact = a spreadsheet with correct citations; verifier = grading against both subjective (stylistic) and objective (correctness) criteria.
- Human intelligence at the grading/eval step is core to Mercor's business — verification of high-stakes expert work is not fully automatable today.
- Evals are the bottleneck to agent deployment, and building one per department lets a company rank its top five agent opportunities systematically and quantitatively rather than by intuition.
- Eval failures feed continuous learning: triage the failure reason up into the skills file so it never recurs, then post-train the model on those failures so it never regresses.
- Data monetization is an emerging line of work: the full scaffolding (task, trajectory, context, artifact, rubric) from real enterprise workflows is high-value training data for foundation model labs.

## Detailed Notes

### 00:02 — Introduction and Mercor's origins
Adarsh introduces himself as founder and co-CEO of Mercor, a company he started at 19 during his second year at Harvard with co-founders he met on his high school debate team (one was his debate partner). The company began by working with AI labs, selling data to make models better. The driving insight was that models had become sophisticated enough that the useful work was no longer annotating an image to check for a stop sign — it was making models better at engineering, medical tasks, and legal tasks. That requires genuinely sophisticated human expertise, plus the ability to structure that data correctly for the agentic paradigm in RL environments and gyms.

### 01:10 — Why the focus shifted to enterprise
In 2026 Mercor's main focus area — which the speaker notes is not widely known — is enterprise. He describes a layered market: frontier labs at the base, then "neo labs," then applied-layer companies and startups like Harvey and Cursor, and finally the average enterprise. All four layers want to own their own intelligence, apply it throughout the company, and train their own models, and all four need fundamentally the same offering in training and evals.

### 01:51 — Two paths to owning your intelligence
There is a large shift toward every company wanting to own its own intelligence, and two main ways to do it. The first is training your own model: Cursor's Composer model is cited as an example of a company training a coding model it can then fine-tune with all of its own data and infrastructure. The second is adopting a frontier model and engineering a harness that is very well tuned to the specific product or use case. The common thread is that either route demands a really good eval — which is where Mercor comes in, building on its work with the labs and its frontier benchmark APEX.

### 02:43 — Why enterprise AI projects stall
Most enterprise AI use cases never reach production, whether the goal is training a model for an external agent or deploying agents internally, and the reason is the absence of any way to measure ground truth or success. The resulting "guessing game" loop: you have no systematic way to identify agent opportunities in your products, so you guess where to start; you speculate on the agent's behavior; you deploy it, maybe try it in a sandbox, and assume it roughly works; then you improve it based on failures that are largely observed or anecdotal. This loop is the motivation for an eval-driven approach to enterprise AI deployment.

### 03:32 — What an eval actually is: the five-part scaffolding
"Eval" is an overloaded term, so the speaker grounds the definition in APEX. Working with labs, Mercor benchmarks new frontier models across many tasks and domains; in agentic use cases models work over many hundreds of turns, and the value comes from analyzing the trajectory to figure out where and why the model fails, then suggesting how to improve capability. The same structure transfers to enterprise. An eval needs: (1) the task — what the model is actually doing; (2) the trajectory — the agent's reasoning and rationale; (3) the artifact it produces; (4) the world — the context the agent traverses; and (5) a rubric or verifier. APEX is built on exactly this structure across many domains, and it is equally useful for any high-stakes AI deployment because it gives full observability into what the agent is doing and why it fails.

### 05:13 — Worked example: an investment banking merger model
A concrete eval: a banker prompts the model to update a merger model to show how a deal affects both companies. Done manually, the analyst would open Excel, look at a specific merger model, go into a data room, get feedback or catch an error, look it up, and then produce the model. Deploying an agent to do this requires observability over all of those steps. Mapped to the scaffolding: the task is updating the merger model; the trajectory is every tool call — found the merger model, updated deal terms, built the tables; the result is the merger model as a spreadsheet with correct citations; and the verifier grades the responses against subjective criteria (stylistic guidelines) and objective criteria (is it actually correct). Human intelligence at that grading and eval step is described as core to Mercor's business.

### 06:37 — Four things evals unlock for enterprises
First, evals are in large part *the* bottleneck to successfully deploying agents, and they also diagnose where the opportunities are: build an eval per department, with a proper mapping of tasks, ground truth, and rubrics, and you can derive the top five places in the company to deploy agents — finding where agents create value systematically and quantitatively rather than by guesswork. Second, they let you actually deploy agents and teach them what "good" looks like inside a specific company, automating those processes. Third, evals are the foundation for continuous learning: when an agent fails an eval you triage the failure reason up into the skills file so it never happens again, and you can post-train a model on those failures so it never regresses. Fourth, an effort underway with several leading companies is data monetization — the labs badly want models that work on real enterprise use cases, and the full scaffolding (task, trajectory, context, artifact, rubric) is very valuable training data at the foundation model level.

## Notable Quotes
- "The models had gotten sophisticated enough that it wasn't just about, you know, annotating an image and seeing if there's a stop sign in it."
- "Most of these enterprise AI use cases never reach production... And that's just because there's no way to actually measure ground truth or success."
- "One thing that we believe, which is pretty core to our business, is that human intelligence is really, really important for that grading step and that eval step."
- "When you have an agent that fails on an eval, then you can triage up the reason it failed out to the skills file and make sure it never happens again."

## Concepts Introduced
- [[Eval-Driven Enterprise AI]] — deploying agents by first building measurable evals with ground truth, instead of guessing at opportunities and fixing anecdotal failures.
- [[Agentic Eval Scaffolding]] — the five-part structure of an agentic evaluation: task, trajectory, artifact, world/context, and rubric/verifier.
- [[APEX Benchmark]] — Mercor's frontier benchmark, spanning many expert domains and built on the same five-part agentic eval structure.
- [[Owning Your Own Intelligence]] — a company controlling its AI capability either by training its own model or by engineering a bespoke harness around a frontier model.
- [[Agent Trajectory Analysis]] — inspecting an agent's multi-hundred-turn reasoning and tool-call sequence to localize where and why it fails.
- [[Skills File Triage]] — routing an eval failure's root cause into an agent's skills file so the same failure cannot recur.
- [[Enterprise Data Monetization]] — selling the eval scaffolding produced by real enterprise workflows to foundation model labs as training data.
