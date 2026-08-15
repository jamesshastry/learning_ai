---
type: Talk Notes
title: "Semantic Alignment Models for Math and Software Engineering"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "137"
speaker: Vijay Ganesh
speaker_org: Georgia Tech
session_type: talk
video: https://youtube.com/watch?v=e0hQ4_gqKMs
tags: [autoformalization, semantic-alignment, neurosymbolic-ai, lean-theorem-prover, contrastive-learning, code-translation, formal-methods]
timestamp: 2026-08-13T00:00:00Z
---

# Semantic Alignment Models for Math and Software Engineering

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Vijay Ganesh (Georgia Tech)
**Video:** [YouTube](https://youtube.com/watch?v=e0hQ4_gqKMs)

## TL;DR
Vijay Ganesh argues that autoformalization — translating natural language mathematics into a formal language such as Lean — is the right lens for making small models beat frontier models on a narrow but high-value task. The key property he identifies is *semantic alignment*: objects with the same semantic content, even when expressed in different modalities (English prose vs. Lean), should sit close together in the model's embedding space, and semantically different objects should sit far apart. Training with a recipe he calls semantic contrastive learning produces models roughly 1,000x smaller than frontier models that nevertheless outperform them on every autoformalization benchmark tested, largely because retrieval becomes far more effective. He is now porting the same idea to code translation — COBOL to Python — where the input program itself serves as the specification and LLM-driven symbolic execution generates a test suite to check input/output semantic equivalence.

## Key Takeaways
- Autoformalization is the task of translating natural language math (English, French) into formal language math (Lean or another theorem-proving language), so that a theorem prover can mechanically check the proof.
- The motivation is that human-written proofs are often incomplete — missing steps the mathematician may not even be aware of — and sometimes outright incorrect.
- The correctness criterion for the translation box is *semantic equivalence*: the semantic content of the input (e.g. the Pythagorean theorem) must match the output Lean, down to talking about right-angle triangles and the same relationship.
- The design goal was explicitly a model at least 1,000x smaller than frontier models that still outperforms them on this single task.
- Semantic alignment is the property that same-semantic-content objects in different modalities are close in embedding space and different-content objects are far apart; the concept is not new, but in mathematics it takes on this particular meaning.
- The main practical payoff of semantic alignment is at retrieval time — retrieval becomes far more effective, which is what makes the small model competitive.
- The training recipe is called semantic contrastive learning; the resulting models beat frontier models on all benchmarks tested.
- The same property generalizes beyond math: code translation between languages, specification-to-circuit, and connecting definitions across different areas of math to discover new relationships — all without frontier-model access.
- For the COBOL-to-Python translation tool, no separate specification is needed because the input program *is* the specification; LLM-driven symbolic execution generates a test suite that is run on the output to check semantic equivalence.

## Detailed Notes

### 00:02 — Framing: formal methods and neurosymbolic AI
Ganesh introduces himself as a professor of computer science at Georgia Tech working in formal methods and neurosymbolic AI for mathematics, physics, and code. He flags up front that his problem differs from the two preceding speakers': he is focused on autoformalization rather than agent orchestration or deployment concerns.

### 00:25 — What autoformalization is and why it matters
Autoformalization means translating natural language math — written in English, French, and so on — into formal language math expressed in Lean or another theorem-proving language. The motivation is epistemic hygiene: human-written proofs are frequently incomplete, with missing steps the authors themselves may not notice, and sometimes they are simply incorrect. Once a statement and proof are in Lean, the Lean theorem prover can mechanically check whether the theorem was actually proven.

### 01:26 — Semantic equivalence as the correctness criterion
The goal is a "box" that takes natural language math in and emits equivalent formal language math. Ganesh is precise about what equivalent means: semantic equivalence. If the Pythagorean theorem goes in, the Lean that comes out must be about right-angle triangles and must express the same relationship. This is the specification the whole system is trying to meet.

### 02:00 — The 1,000x smaller target
The team set itself the task of building this box at a scale at least 1,000x smaller than the frontier models — possibly smaller still — and asked how one trains such a model so that it outperforms the largest frontier models on this one task. Framing the goal as task-specific superiority rather than general capability is what makes the small-model approach tractable.

### 02:28 — Semantic alignment defined
The property Ganesh proposes is semantic alignment. The concept exists in other settings, but in mathematics it means specifically: given two objects represented in different modalities (natural language math and formal language math), if they carry the same semantic content they should be close by in the model's embedding space; if their semantic content differs they should be far apart. Imbuing the model with this property makes it substantially more effective at autoformalization, with the gain concentrated at retrieval time.

### 03:29 — Generality of the property
The value is not confined to math translation. Ganesh lists code translation from one language to another, going from a specification to a circuit, and connecting definitions from different areas of mathematics to surface relationships and thereby discover new math. The last case is notable because it suggests discovery work can be done with very small models rather than requiring frontier-model access.

### 04:05 — Semantic contrastive learning and results
The training recipe is called semantic contrastive learning: the model is trained so that same-semantic-content objects land near each other in embedding space. The reported result is a model far more powerful than frontier models on all the benchmarks tested.

### 04:26 — Carrying the idea into code translation
The current work applies the approach to legacy code modernization: taking COBOL programs and translating them into Python, with verification tools and automated testing tools deployed on the input program. A key simplification is that no specification is required, since the input program is the specification. LLM-driven symbolic execution generates a test suite from that input program, and the suite is then run against the output to check whether the input and output programs are semantically equivalent. Ganesh notes the strong business case for code translation.

### 05:13 — Takeaway
Wherever you have access to formal objects and are translating between modalities — informal to formal, or formal to formal — imbuing the model with semantic alignment is a good way to build a system that stays small yet scales to very large code bases.

## Notable Quotes
- "The problem is that often human-written proofs are incomplete, meaning they are missing steps and the human mathematicians may not be aware of that."
- "If two objects which are represented in different modalities, but they have the same semantic content, then we want them to be close by in the embedding space of the model."
- "In this setting, we don't need specifications because the input program is the specification."

## Concepts Introduced
- [[Autoformalization]] — translating natural language mathematics into a formal, machine-checkable language such as Lean.
- [[Semantic Alignment]] — the property that semantically equivalent objects in different modalities are close in embedding space and semantically different ones are far apart.
- [[Semantic Contrastive Learning]] — the training recipe used to imbue a small model with semantic alignment.
- [[Semantic Equivalence]] — the correctness criterion requiring input and output to carry identical semantic content.
- [[LLM-Driven Symbolic Execution]] — using an LLM alongside symbolic execution to generate a test suite from an input program for equivalence checking.
