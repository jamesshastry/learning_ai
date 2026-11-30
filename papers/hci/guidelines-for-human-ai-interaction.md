---
type: Paper
title: "Guidelines for Human-AI Interaction"
authors: [Saleema Amershi, Dan Weld, Mihaela Vorvoreanu, Adam Fourney, Besmira Nushi, Penny Collisson, Jina Suh, Shamsi Iqbal, Paul N. Bennett, Kori Inkpen, Jaime Teevan, Ruth Kikin-Gil, Eric Horvitz]
year: 2019
venue: CHI 2019
resource: https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/
tags: [hci, human-ai-interaction, design-guidelines, ux, usability, hax-toolkit, explainability]
timestamp: 2026-11-29T00:00:00Z
---

# Guidelines for Human-AI Interaction

## Summary

Synthesizes two decades of advice on designing AI-infused interfaces into **18 generally applicable guidelines**, then validates them through multiple rounds of evaluation. The authors gathered 168 candidate recommendations from industry articles, academic literature, and prior design guidance; clustered them into 35 concepts; dropped those that were too vague (e.g. "build trust"), too scenario-specific, or not AI-specific; and arrived at 20 guidelines. A modified heuristic evaluation by 11 team members reduced these to 18. A user study with 49 design practitioners then applied the guidelines to 20 popular AI-infused products, and a final expert review (11 UX experts) confirmed the revised wording. The paper received a CHI 2019 Honorable Mention.

The guidelines are grouped by when they apply in the user's interaction: **Initially**, **During interaction**, **When wrong**, and **Over time**.

### The 18 guidelines

**Initially**
- **G1 - Make clear what the system can do.** Help the user understand what the AI system is capable of doing.
- **G2 - Make clear how well the system can do what it can do.** Help the user understand how often the AI system may make mistakes.

**During interaction**
- **G3 - Time services based on context.** Time when to act or interrupt based on the user's current task and environment.
- **G4 - Show contextually relevant information.** Display information relevant to the user's current task and environment.
- **G5 - Match relevant social norms.** Ensure the experience is delivered in a way that users would expect, given their social and cultural context.
- **G6 - Mitigate social biases.** Ensure the AI system's language and behaviors do not reinforce undesirable and unfair stereotypes and biases.

**When wrong**
- **G7 - Support efficient invocation.** Make it easy to invoke or request the AI system's services when needed.
- **G8 - Support efficient dismissal.** Make it easy to dismiss or ignore undesired AI system services.
- **G9 - Support efficient correction.** Make it easy to edit, refine, or recover when the AI system is wrong.
- **G10 - Scope services when in doubt.** Engage in disambiguation or gracefully degrade the AI system's services when uncertain about a user's goals.
- **G11 - Make clear why the system did what it did.** Enable the user to access an explanation of why the AI system behaved as it did.

**Over time**
- **G12 - Remember recent interactions.** Maintain short-term memory and allow the user to make efficient references to that memory.
- **G13 - Learn from user behavior.** Personalize the user's experience by learning from their actions over time.
- **G14 - Update and adapt cautiously.** Limit disruptive changes when updating and adapting the AI system's behaviors.
- **G15 - Encourage granular feedback.** Enable the user to provide feedback indicating their preferences during regular interaction with the AI system.
- **G16 - Convey the consequences of user actions.** Immediately update or convey how user actions will impact future behaviors of the AI system.
- **G17 - Provide global controls.** Allow the user to globally customize what the AI system monitors and how it behaves.
- **G18 - Notify users about changes.** Inform the user when the AI system adds or updates its capabilities.

## Key Contributions

- **A unified, validated guideline set** — consolidates scattered heuristics (including Horvitz's mixed-initiative principles, 8 of which map onto the 18) into one list that is specific enough to check by inspecting an interface
- **Four-phase validation method** — consolidation, internal modified heuristic evaluation, 49-practitioner user study across 20 products in 10 categories, and expert review of rewordings; a rare case of design heuristics being tested for clarity and relevance rather than just proposed
- **Usable as a heuristic-evaluation instrument** — evaluators look for both applications and violations of each guideline in a real product, which makes the set directly usable for audits of existing systems and design ideas
- **Deliberate scope choices** — focuses on observable interface behavior, so model-layer principles (e.g. inferring ideal action under uncertainty) and abstract goals like "build trust" are excluded; the authors note some guidelines do not map cleanly to products without a GUI such as voice assistants or activity trackers, and that high-risk domains may need specialized guidance
- **Guideline confusions identified** — pairs such as G1/G2, G1/G11, G3/G4, G4/G13, G12/G13, and G15/G17 were hardest to distinguish, and rewordings (e.g. splitting "invocation, correction, dismissal" into G7-G9) addressed this; also documents tensions between guidelines (e.g. conveying consequences (G16) while learning actively from behavior (G13) when the model is complex)

## Why It Matters

This is the most widely used checklist for human-AI interaction design and the origin of Microsoft's **HAX Toolkit**, which operationalizes the guidelines for product teams:

- **HAX Design Library** — teaches each guideline with design patterns and real-product examples
- **HAX Workbook** — a discussion and planning guide that helps a team prioritize which guidelines to implement first and how
- **HAX Playbook** — aimed at products using natural language processing; helps teams anticipate common failures and plan mitigations

The guidelines predate LLM-based products, but they map directly to current concerns: setting expectations about capability and error rate (G1, G2), graceful degradation and disambiguation (G10), explanations (G11), correction and feedback loops (G9, G15), and notifying users when model behavior changes (G14, G18). They are a good complement to evaluation-centric material on how to *measure* AI quality, because they specify what the interface must make possible for users.

## Connections

- Google's *People + AI Guidebook* (summary: `books/summaries/people-ai-guidebook.md`) covers the same territory (expectations, trust and explanations, feedback and control, errors) as chapters with worksheets rather than a checklist
- CS347 (HCI) Lecture 10, Human-Centered AI, and Lectures 04-06 on design cover the interaction-design foundations these guidelines build on
- Relevant to the CS329Z evaluation and safety lectures: the guidelines can serve as a rubric for interface-level evaluation of AI products
- *Building AI-Powered Products* (summary: `books/summaries/building-ai-powered-products.md`) frames the product-management side of the same decisions (when to automate, how to roll out AI features)
- Related to [Constitutional AI](../language-models/constitutional-ai.md) and [InstructGPT](../language-models/instruct-gpt.md) at the model layer: those papers shape model behavior, while these guidelines shape how that behavior is presented and corrected in the interface
