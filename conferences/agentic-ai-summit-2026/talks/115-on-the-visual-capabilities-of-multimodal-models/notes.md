---
type: Talk Notes
title: "On the Visual Capabilities of Multimodal Models"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "115"
speaker: Raja Giryes
session_type: talk
video: https://youtube.com/watch?v=UtgEMrt1Gbg
tags: [multimodal-models, spatial-cognition, vision-language-models, compositional-reasoning, mental-imagery, in-context-learning, benchmarks]
timestamp: 2026-08-13T00:00:00Z
---

# On the Visual Capabilities of Multimodal Models

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Raja Giryes
**Video:** [YouTube](https://youtube.com/watch?v=UtgEMrt1Gbg)

## TL;DR
Against a summit otherwise dominated by coding agents, Giryes argues that the next capability frontier is multimodal — we live in a visual world, yet today's multimodal models are essentially a very strong LLM with a comparatively under-invested visual head bolted on, so most of the reasoning demonstrably happens on the language side. He traces a decade-shaped arc compressed into two years: compositional reasoning failures (models treating "three zebras and two giraffes" as a bag of words) were fixed once the field named the problem, and the same is now happening for spatial cognition, where frontier models went from near-chance two years ago to roughly a 3-year-old's level in January and to near-100% on perspective taking (Opus 4.6, Gemini 3.1) today. His group's work with colleagues at Apple offers a mechanism: probing the internal weights of models that cannot generate images shows they are nonetheless internally *imagining* the visual solution, and explicitly supervising that imagination improves performance. The meta-lesson: asking the right question is what actually moves science, and multimodal models should be trained to generate the visual part, not just text.

## Key Takeaways
- Modern multimodal models are architecturally lopsided: heavy investment goes into the LLM, while the visual head is "some nice visual language model that we found somewhere and you attach to it," trained jointly only in post-training.
- Interpretability work ("performance gap in entity knowledge," ACL, one year prior) found that when these models do multimodal understanding, most of the analysis happens in the LLM part, not the visual part.
- In-context learning inverts for VLMs: unlike LLMs, feeding too many in-context images makes multimodal models *more* confused — again because training leans on the language pathway.
- Two years ago, a study on whether spatial cognition emerges in frontier models found all of them near chance on mental rotation, perspective taking, maze completion, and shortcut discovery.
- By January 2026 the "Baby Vision" study put frontier models at roughly the spatial-cognition level of a 3-year-old child — "nice to grow to become 3 years old in 1 and 1/2 year."
- A February 2026 study calibrated against human solve time: frontier models handle only spatial-cognition tasks that a human solves in about 10 seconds.
- Task-by-task today: perspective taking is near 100% for Opus 4.6 and Gemini 3.1; maze completion is still weak but GPT 5.4 made a large leap from near-chance only three months ago; shortcut discovery improved similarly.
- Work with colleagues at Apple probed the weights of image-*consuming* but non-image-*generating* models in open-loop tasks (only the first frame shown) and found the model internally reconstructs the visual solution — e.g. rotating shapes to test chirality, or assembling characters.
- Adding and supervising that imagination ability explicitly produced measurable performance improvements, suggesting emergent internal imagery is *why* spatial scores jumped.

## Detailed Notes

### 00:02 — Framing: coding agents aren't the whole story
Giryes opens by deliberately breaking from the summit's coding-agent theme. His angle is adding *new* capabilities rather than extending existing agentic coding ones. Most current models focus on coding "because it's easier to work like that," but the human experience of the talk itself is the counterargument: the audience doesn't just read text, they see the speaker and the room. We live in a multimodal world, so the operative question is what visual capabilities multimodal models actually have.

### 00:52 — The field's pattern: name the problem, and solutions follow in one to two years
A recurring observation frames the whole talk: once people start asking the right question, solutions appear within a year or two. His running example is compositional reasoning. Older multimodal models captioning an image of, say, three zebras and two giraffes would scramble the numbers and names together, treating the scene as a bag of words. His group attacked this with tree structures — decomposing captions into trees and producing denser, better-aligned captions — effectively teaching the model to be structured. Things improved measurably from there.

### 02:10 — Where the reasoning actually happens
The next line of work analyzed the internal workflow of understanding. One paper with colleagues, on the performance gap in entity knowledge (ACL, a year before the talk), asked where in a multimodal model the reasoning occurs. The finding is structural: every modern multimodal model is a very strong LLM with a visual head attached, and when you trace multimodal understanding, most of the analysis is happening in the LLM, not the visual component. A companion result concerns in-context learning: an LLM strength that becomes a liability in VLMs, where overly long in-context sequences with too many images confuse the model. Both point to the same root cause — training relies mainly on the language part — and both suggest a shift is needed.

### 04:05 — Spatial cognition as the test case
The talk narrows to spatial cognition. A study by colleagues two years earlier asked whether spatial cognition emerges in frontier models, evaluating four tasks: mental rotation (which shape is the same shape rotated?), perspective taking (e.g. the angle between a bat and a dog from some viewpoint), maze completion, and shortcut discovery (show the model a walkthrough of a place along a non-shortest path, then ask it to take the shortest path). At the time, all frontier models — GPT included — performed close to chance.

### 05:44 — Two years of progress, measured three ways
Three measurements chart the improvement. First, the original near-chance baseline two years prior. Second, "Baby Vision" in January of the talk year ran a similar exploration and placed frontier models at the level of a 3-year-old child — going from knowing nothing to age three in a year and a half, which Giryes notes wryly is faster than we'd normally want to grow. Third, a February 2026 study benchmarked against human solve time and found frontier models can handle spatial-cognition tasks that take a human roughly 10 seconds; things like mental rotation and maze solving that take humans longer remain out of reach. "Not so great, but better than what we had before."

### 07:22 — Per-task state of the art
Broken down by task: perspective taking has gone from near chance two years ago to almost 100% for Opus 4.6 and Gemini 3.1 — an impressive two-year swing. Maze completion is still not great in absolute terms, but GPT 5.4 made a great leap from near-chance as recently as three months before the talk. Shortcut discovery shows the same shape of improvement. Which raises the mechanistic question: why is this happening?

### 08:09 — Do multimodal models imagine? Probing internal visual reconstruction
Recent work with colleagues at Apple asked whether multimodal models imagine, and answers yes. The setup studies spatial-cognition tasks in an *open-loop* case: the model sees only the first frame and must emit the step it would take to solve the game. Taking a model that can receive images but cannot generate them, they attach a transformer probe to the weights. The probe shows the model is internally imagining how to solve the problem — for a chirality question about two shapes, the internal weights reconstruct exactly the visual manipulation a human would perform (rotating the shapes to see if they coincide). The same holds for assembling characters.

### 10:02 — Supervising imagination, and two closing points
If a non-image-generating model already does this internally, the obvious move is to make it explicit: they added an imagination ability to the model and supervised it, and saw performance improve. Further results are skipped for time. Giryes closes on two points. First, asking the right question is what advances science — the spatial-cognition arc is the proof. Second, multimodal models should not focus on text alone; getting them to generate the visual part helps the model improve a lot.

## Notable Quotes
- "when you hear me now, you don't just see a text. You see me. You see everything. So, we live in a multimodal world."
- "if you look at all modern multimodal models, you have very strong LLM and a nice visual head attached to it."
- "Which is nice to grow to become 3 years old in 1 and 1/2 year. But usually we want to grow slower."
- "we found that the model is doing it in its internal weights. And maybe this is the reason for the great improvement that we see that model started to imagine."

## Concepts Introduced
- [[Spatial Cognition in Multimodal Models]] — the family of visual-reasoning abilities (rotation, perspective, navigation) used as the talk's benchmark for progress beyond text.
- [[Compositional Reasoning]] — binding attributes, counts, and objects correctly in a scene rather than treating a caption as a bag of words.
- [[LLM-Dominant Multimodal Architecture]] — the prevailing design of a heavily-trained LLM with a lightly-invested visual head attached, causing reasoning to concentrate on the language side.
- [[Mental Imagery Probing]] — attaching a transformer probe to a non-generative model's weights to reveal internally reconstructed visual solutions.
- [[Supervised Imagination]] — explicitly training a multimodal model to produce the internal visual reconstruction, yielding performance gains.
- [[Open-Loop Spatial Evaluation]] — showing a model only the first frame of a task and asking it to emit the solving step, with no intermediate feedback.
- [[Multimodal In-Context Learning Degradation]] — the VLM-specific failure where too many in-context images confuse rather than help the model.
