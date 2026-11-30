---
type: Talk Notes
title: "Own the Loop: How Designers and Researchers Win with AI Evals"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "14"
speaker: Setor Zilevu
speaker_org: Figma
session_type: talk
video: https://youtube.com/watch?v=VfA-vjsFQ1o
tags: [ai-product-design, evals, rubrics, llm-as-judge, ux-research, grader-calibration, failure-modes, model-quality, design-leadership]
timestamp: 2026-11-29T00:00:00Z
---

# Own the Loop: How Designers and Researchers Win with AI Evals

**Conference:** Config 2026 (Figma)
**Speaker:** Setor Zilevu (Figma)
**Video:** [YouTube](https://youtube.com/watch?v=VfA-vjsFQ1o)
**Format:** ~18 min talk

## TL;DR
Setor Zilevu, a researcher who has worked on AI quality at Virginia Tech, Google, Meta and now Figma, argues that AI evals are not an engineering-only artifact but the core craft of research and design applied at the model layer. His origin story sets up the thesis. He built an early at-home stroke-rehab system with apps and wearable sensors. In a pilot at Emory University it told a patient, John, that he was improving while a therapist in the room could see he was overcompensating with his shoulder. The model was **accurate (it passed every test case) but wrong**, because nobody had asked whether the team's definition of good matched the therapist's. He then redefines an eval in plain terms: **take human disagreement, distill it into shared measurable criteria, and use those criteria to systematically steer the product's output**. A room-wide vote on two AI-generated running-app homepages splits the audience, and that split is the point: "disagreement isn't the problem, it is the data." Because AI output is non-deterministic and user expectations keep rising, quality can no longer be checked at the end of an ideate-build-ship pipeline. It has to be **directed throughout** a continuous loop: define intent, set success criteria, measure, learn, repeat. Edna Mode building Jack-Jack's suit in *Incredibles 2* is his analogy for steering a probabilistic system. The loop runs across three layers. **Human evals** use a rubric and expert graders, which yields ground truth but is slow and costly. **Auto evals** teach an LLM the calibrated rubric so it can score thousands of outputs, but uncalibrated graders mean you are "scaling noise." **UX evals** watch real users in their own context, which catches what in-a-vacuum grading misses. He walks through one full cycle at Figma: prioritizing which agent use cases to nail, writing the initial rubric and calibrating graders, measuring dimensions such as content quality, response quality and prompt success, and sending the high-frequency, high-severity failure modes to engineering. Scores rose and leadership noticed. He closes with **four levers designers and researchers can own**: system prompts, eval design ("whoever defines the rubric defines the target"), datasets and capabilities.

## Key Takeaways
- **Accurate is not the same as right.** The rehab system measured movement, tracked progress and gave feedback exactly as specified, and passed every test case, yet it nearly trained a patient into a harmful compensation pattern. The missing question was whether the team's definition of good matched the domain expert's.
- **An eval, in one sentence:** take human disagreement, distill it into shared measurable criteria, and use those criteria to systematically steer the product's output.
- **Disagreement is the data.** When the audience split on two generated designs, each person had a different reason. In traditional product work that looks like a problem; in AI development it is the raw material for criteria.
- **Myth 1: evals are strictly an engineering problem.** The assumption is that whoever builds the model owns its measurement and therefore owns the definition of good. But the hard part of the exercise was judging the output and articulating why, not generating it.
- **Myth 2: define good once and you're done.** Expectations evolve. "What feels like magic today will feel like a baseline requirement a month from now," so the definition of good has to move with the human context.
- **Deterministic pipelines no longer fit.** Ideate → visualize → build → ship worked because software was predictable. The same prompt given three times now yields three different outputs.
- **Quality is directed throughout, not verified at the end.** Building becomes a continuous process of defining what the product should become and steering it there. Designers and researchers become orchestrators who sit between the model and the value it gives people.
- **The loop: define intent → set success criteria → measure → learn → repeat**, running continuously, with you directing it.
- **Edna Mode as an eval practitioner.** She started from "what does Jack-Jack need?" rather than a spec, observed his unpredictable powers, and kept deciding what to improve next. That is how you steer a probabilistic system you can't fully specify.
- **Human evals turn opinion into measurement.** Write the criteria as a rubric and hand it to expert graders whose scores become the team's ground truth. The limit is that graders are expensive and slow.
- **Auto evals scale the rubric.** Teach an LLM to apply the rubric your graders were calibrated on and you can score thousands of outputs instead of dozens. But auto evals are only as good as the humans they learn from: uncalibrated graders mean "you're just scaling noise."
- **UX evals cover the vacuum problem.** Human graders and LLM judges score outputs in isolation, but real users bring their own workflows and context. UX evals put the product in front of real users in their natural context.
- **UX evals differ from traditional research in where the signal goes.** The observations feed directly into model-quality improvements, not only into product or UI changes.
- **Calibration is the key word.** A written rubric isn't enough. Graders have to score the same output consistently, which turns one person's opinion into a shared, measurable language.
- **Existing research skills map one-to-one onto eval work.** Defining a North Star becomes writing the success rubric. Understanding disagreement becomes calibrating graders. Surfacing user needs becomes building eval sets. Synthesizing findings becomes triaging failure modes.
- **Prioritize before measuring.** "You can't improve everything at once." Much of his early Figma work was choosing which use cases the agent most needed to be good at and getting the eval sets right.
- **Triage failures by frequency and severity.** The things that broke often and the things that broke badly went straight to engineers as concrete fix signals. As fixes landed, scores rose and the flywheel started.
- **Model quality is a route to strategic influence.** At Figma, eval-driven quality recommendations reached the exec team and the chief design officer. That is a shift from influencing the product indirectly to shaping it directly.
- **Four levers on model behavior:** system prompts (tone, guardrails, what it will and won't do), eval design (the bar everything is measured against), datasets (what the model learns from and is judged on, chosen for user need rather than ease of collection) and capabilities (the tools and context it is given).

## Detailed Notes

### 00:59 — A researcher's origin story
Zilevu opens with a "confession": for five years he has been "cosplaying as a researcher." He had planned on neurosurgery but was afraid of blood and needles, so he moved into computer science to stay away from medicine. Just before his undergraduate graduation his father had a stroke. Seeing the uncertainty and the complexity of patient recovery up close pulled him back toward healthcare, and his master's and dissertation were on using AI to improve patient outcomes. The belief he carries from this is that families deserve access to high-quality care through technology.

### 02:28 — The cyber-human rehab system and John
Early in his career he helped build one of the first **cyber-human systems for stroke survivors**: interactive apps plus wearable sensors that let patients get therapist-quality feedback at home. In a pilot at Emory University, a participant named John, whose mild stroke had left his left arm weak, used one of Zilevu's apps to go through his exercises. The app kept telling him his movements were improving, and John was thrilled. A therapist watching the same screen saw something the system couldn't: John was **overcompensating by extending his shoulder** to make up for the weak arm. Without her, he might have practiced the wrong pattern for months, which would have made recovery about ten times harder.

### 03:57 — Accurate but wrong
The system did exactly what it was asked: it measured movement, tracked progress and gave feedback. It passed all its test cases. It was still wrong, because the team never asked **"did our definition of good match the therapist's?"** They later reworked the system to match the therapist's expectations. The question he carries forward is how many AI products today look accurate but don't do what people actually need, and how teams decide what AI *should* do, not just what it *can* do.

### 05:09 — Evals feel like they're not for you
Across Virginia Tech, Google, Meta and Figma, that same question kept coming back in the form of AI evals. At first he thought evals were reserved for ML scientists. He describes a familiar product meeting where an engineer says "we need to improve our eval coverage" or "our benchmark data is saturated," and designers nod, write it down and Google it later without much luck. His promise is that by the end of the talk the audience will know what evals are, how to run them, and why they are the best people in the room to lead them.

### 06:00 — The design X vs. design Y exercise
He prompts an AI design tool with "create a homepage for a running mobile app" and shows two outputs. The audience votes and splits roughly in half. Asked why, everyone would give a slightly different reason, because backgrounds and experience shape how people perceive quality. In the past a split room meant "nobody agrees, we have a problem." In AI development **that disagreement is the data**, and it is the starting point of an eval. His definition: an eval takes human disagreement, distills it into shared measurable criteria, and uses those criteria to systematically steer the product's output.

### 07:17 — Two myths
- **Evals are strictly an engineering problem.** Engineers build the model, so people assume they own the measurement and the definition of good. The exercise shows that the hard part is evaluating whether an output is good and saying why.
- **Good is defined once.** Expectations evolve, and today's magic is next month's baseline. As the human context shifts, the definition of good has to shift with it.

### 08:00 — From deterministic shipping to directed quality
Historically, products went through ideate → visualize → build → ship, which worked because the software was deterministic. AI breaks that: the same prompt three times gives three different outputs. Building now means continuously defining what the product should become and steering it there. **"Quality is no longer verified at the end. Quality is directed throughout."** Designers and researchers become orchestrators who sit between the model and the value it gives people. On this nonlinear path, their decisions about what to prioritize, what to measure and where the model has to improve determine what the product becomes.

### 08:57 — Edna Mode and Jack-Jack
He plays the *Incredibles 2* clip in which Edna has built Jack-Jack a sensor-laden suit with countermeasures for his unpredictable powers, such as flames. What people miss, he argues, is that Edna didn't start from a spec. She started from "what does Jack-Jack need?", then observed, learned, found powers she hadn't anticipated, and kept deciding what to improve next. She wasn't only observing; she was directing the outcome. Jack-Jack isn't an AI model, but his behavior is probabilistic and can't be specified in advance, and Edna still steered both the suit and him. The same process applies to AI products: **define intent, set success criteria, measure, learn, repeat**, continuously.

### 11:13 — Three layers where the loop runs
The loop runs across **human, auto and UX** evals, and designers and researchers can shape all three. The audience couldn't agree earlier because no criteria had been set. Without criteria everyone is guessing, and guessing can't be tracked.

- **Human evals (11:49).** Write down what good means, turn the criteria into a rubric, and give it to expert graders to score outputs. "This is the moment where good stops being an opinion and becomes measurement." Grader scores become the team's ground truth. The drawback is that graders are expensive and grading is slow, which limits scale.
- **Auto evals (12:32).** Use AI to grade AI. Take the rubric your graders were calibrated on and teach an LLM to apply it, so you score thousands of outputs automatically instead of dozens. The catch is that auto evals are only as good as the human graders they learn from. If those graders aren't calibrated, "you're no longer scaling judgment, you're just scaling noise."
- **UX evals (13:02).** Human graders and LLMs both score outputs in a vacuum. Real users bring workflows and context that neither captures, so UX evals put the product in front of real users and watch them in their natural context. On the surface this looks like traditional research. The difference is that the signal from real users **feeds directly into model improvements**.

### 13:44 — This is research and design work
He asks who has spent years tracking emerging user needs, defining objective quality standards and translating human behavior into product signals. The answer is researchers and designers. "This isn't an engineering bottleneck. This is core research and design." The skills aren't new; they are being renamed and applied at the model layer:

| Existing expertise | Eval equivalent |
|---|---|
| Defining the North Star | Writing the success rubric |
| Understanding disagreement | Calibrating graders |
| Surfacing user needs | Building eval sets |
| Synthesizing findings | Triaging failure modes |

### 14:52 — One full cycle at Figma
1. **Intent.** Before measuring, decide what the model needs to be good at and what to focus on first. You can't improve everything at once. His early Figma work was helping the team prioritize which use cases the agent had to nail, and getting the eval sets right.
2. **Criteria.** Define good in a way others can apply exactly as you would. He wrote the initial rubric and **calibrated the graders**. Calibration means graders score the same output consistently, which turns success into a shared language instead of one person's opinion.
3. **Measure.** What you measure depends on the direction you want to steer. His human-eval examples are **content quality, response quality and prompt success**. Analyze performance on each dimension and surface the gaps to engineering for prioritization.
4. **Learn and improve.** Each test pointed to the **high-frequency and high-severity failure modes**, the things that broke often and the things that broke badly. Those went to engineers as concrete signals. As fixes landed, scores went up and "the flywheel begins to happen."

### 16:31 — Leadership visibility
Over time the impact reached leadership. He shows Figma's chief design officer reacting to the improvement trajectory, and notes how often the team's direct recommendations and quality fixes were highlighted to the exec team. The shift he wants designers and researchers to make is **from influencing the product indirectly to shaping it strategically and directly through model quality**.

### 17:06 — Four levers on model behavior
1. **System prompts.** Shape production behavior: tone, guardrails, what the model will and won't do.
2. **Eval design.** Designing the eval means designing what good means, and everything is measured against the bar you set. "Whoever defines the rubric defines the target."
3. **Datasets.** Decide what the model learns from and is judged on, and make sure the data reflects what users actually need rather than what is easy to collect.
4. **Capabilities.** Shape the tools and context the model is given, which determines what it can actually do for people.

### 17:52 — Close
"AI doesn't know where it's going. It only knows where we've been. Someone has to point it forward." Designers and researchers have spent their careers working between what exists and what should exist, and he asks them to be the architects of what comes next and to "own the loop."

## Notable Quotes
- "Our model was accurate. Technically, it passed all of our test cases. But it was also wrong." [04:19]
- "That disagreement isn't the problem. That disagreement is the data." [06:57]
- "Quality is no longer verified at the end. Quality is directed throughout." [08:36]
- "If your graders aren't calibrated, you're no longer scaling judgment, you're just scaling noise." [12:54]
- "Whoever defines the rubric defines the target." [17:27]

## Concepts Introduced
- [[Custom Evaluations (Evals)]] — redefined as distilling human disagreement into shared criteria that steer model output
- [[Accurate-but-Wrong Gap]] — a system that passes its tests but misses the expert's or user's definition of good
- [[Disagreement as Data]] — divergent human quality judgments as the raw material for eval criteria
- [[Evolving Definition of Good]] — quality bars that rise as user expectations shift, so criteria must be revisited
- [[Quality Directed Throughout]] — continuous steering of AI quality instead of end-of-pipeline verification
- [[Intent-Criteria-Measure-Learn Loop]] — the continuous eval cycle designers and researchers should own
- [[Human-Auto-UX Eval Layers]] — the three layers on which the loop runs
- [[Expert Human Evals]] — a rubric scored by expert graders, producing ground truth
- [[LLM-as-Judge]] — auto evals: an LLM applies the calibrated rubric at scale
- [[UX Evals]] — observing real users in their natural context and feeding the signal into model improvements
- [[Rubric-Based Evaluation]] — written criteria that turn quality opinion into measurement
- [[Grader Calibration]] — aligning graders so they score the same output consistently
- [[Frequency-Severity Failure Triage]] — prioritizing what broke often and what broke badly for engineering fixes
- [[Research Skills as Eval Skills]] — the mapping from existing research and design craft to eval tasks
- [[Four Levers of Model Behavior]] — system prompts, eval design, datasets and capabilities

## Connections to Other Talks
- **04 Writing for Humans in an AI World (Chelsea Larsson, Anthropic):** another ai-product-design talk on how designers and writers shape model behavior. System prompts are the first of Zilevu's four levers.
- **15 Designing with Confidence in an AI-Powered World (Bobby Meixner, UserTesting):** user testing as a quality signal, which overlaps closely with the UX-evals layer.
- **18 The Metacognitive Design Loop (Jenny Au & Mike Green, Epsilon):** another loop-based framing of design practice with AI.
- **19 Designing the Product That Can Do Anything (Brian Ringley):** defining "good" for open-ended, non-deterministic products.
- **20 Human Methods, New Material: AI for the Classroom (Goodnotes):** also argues that traditional human-centered research methods carry over to AI.
- **12 Skill Issue (Figma) / 02 Figma Deep Dive: Agents:** the Figma agent whose use cases and eval sets Zilevu's loop prioritized.
- **own-your-intelligence-2026 / 02 When to Build Your Own Agent Harness (Harrison Chase):** the engineering side of the same flywheel (benchmarks, LLM judges, trace curation). Chase's point that "UX design of the agent is underestimated" for feedback lines up with UX evals.
- **cs347 (HCI):** expert evaluation, field studies and the Gulf of Evaluation, which are the research foundations the talk relabels as eval craft.
- **agentic-ai-summit-2026:** many talks on agent evaluation and LLM-as-Judge from the builder's side.

## Open Questions
- How do you calibrate graders in practice (agreement thresholds, adjudication of disagreements), and when is a rubric "calibrated enough" to hand to an LLM judge?
- How do you keep an auto-eval judge aligned as the definition of good evolves month to month without re-running costly human calibration?
- What does a UX eval's output look like in a form engineers can act on directly? Is it converted into rubric items, eval-set examples or something else?
- How do you weigh frequency against severity when the two disagree, for example a rare failure that is catastrophic?
- The talk says expert disagreement is data. When should persistent disagreement be kept as separate rubric dimensions or user segments rather than collapsed into one score?
- How do you guard against the rubric itself becoming a Goodhart target that the model optimizes while missing what users actually need, which is the John failure repeated at the eval layer?
