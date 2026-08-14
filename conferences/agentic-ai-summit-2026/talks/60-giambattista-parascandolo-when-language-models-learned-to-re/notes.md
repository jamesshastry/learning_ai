---
type: Talk Notes
title: "When Language Models Learned to Reason"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "60"
speaker: Giambattista Parascandolo
speaker_org: OpenAI
track: atlas
session_type: talk
video: https://youtube.com/watch?v=mSgjbojpDzQ
tags: [reasoning, test-time-compute, chain-of-thought, openai, gpt-3, scaling, prompting]
timestamp: 2026-08-13T00:00:00Z
---

# When Language Models Learned to Reason

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Giambattista Parascandolo (OpenAI)
**Video:** [YouTube](https://youtube.com/watch?v=mSgjbojpDzQ)

## TL;DR
A deliberately retrospective talk: Parascandolo presents the actual internal OpenAI slides — four to five years old and never intended for public viewing — from the earliest days of the reasoning research program. The framing was a "wheel" of problems where angle is subject and radius is difficulty; pre-training GPT-2/3/4 kept expanding that circle outward, but there was no reason to believe it would ever reach the hardest problems (Andrew Wiles spent seven years on Fermat's Last Theorem, and could only solve *one* such problem in that time). The proposed fix was to add a third axis — thinking time — and the open question was what substrate reasoning would use, since at the time giving a model more time produced literally the same answer. Text turned out to be the substrate that worked: simple prompt additions like "let's think about it step by step" flipped GPT-3 from wrong to sometimes-right on trivial counting problems, and plotting accuracy against generated solution length gave the quantitative signal that justified scaling the whole effort.

## Key Takeaways
- The slides shown are the genuine internal OpenAI decks from ~4-5 years prior, presented unpolished as a "time travel" view of what early reasoning work looked like; the talk explicitly is *not* about the future.
- The mental model was a colorful wheel: angle = subject (AI, math, physics, biology), distance from center = difficulty. Pre-training GPT-2 → 3 → 4 expanded that circle uniformly outward across all subjects.
- The core worry: scaling general-knowledge pre-training alone seemed unlikely to ever expand the circle far enough to cover the hardest problems.
- Andrew Wiles is the motivating human example — 7 years on Fermat's Last Theorem, and crucially he could solve *one* 7-year problem, not everything at that difficulty level. Hard problems are serial, not parallel.
- The proposed third axis was thinking time, turning circles into cones/cylinders. At the time this was non-trivial: a model given more time simply returned the identical answer after a few milliseconds, with no idea what to do with the surplus.
- Context length was a hard ceiling — models had only a few thousand tokens, maybe 8,000, which bounds reasoning to "at most a few seconds."
- The substrate for test-time compute was genuinely open (e.g. recurrent networks doing many internal steps); text won empirically.
- Concrete GPT-3 failures shown: 29 bags of potatoes + 17 more answered as "46 kilos"; a clarinet/piano/dog counting question answered "one"; an object-counting question answered "20" when the truth was 14 — with the correct answer 14 having only ~2% probability under the model.
- Stacking instructions ("let's think about it", "break it down step by step", "show all your work", "make sure there are no mistakes", and the trick of forcing the output to begin with "First,") monotonically increased both solution length and accuracy — the two plots that gave the team confidence to scale.

## Detailed Notes

### 00:02 — Framing: five-year-old slides
Parascandolo opens with the saying that nothing is more stale than yesterday's newspaper, then notes every slide he is about to show is four to five years old. These are the earliest internal presentations from when OpenAI started work on reasoning — never designed for a public audience, hence deliberately ugly. He asks the audience to treat it as time travel: what it felt like to work on reasoning back then, rather than a forward-looking talk.

### 00:43 — The wheel of problems
The definition of reasoning is approached geometrically. Imagine a colorful wheel covering the whole space of problems: moving around the angle changes the subject (AI, math, physics, biology), moving away from the center increases difficulty. Pre-training the GPT series — 2, 3, 4 — expanded the solvable region outward from the middle, covering all subjects a little and pushing to slightly harder problems each generation.

### 01:32 — Why scaling pre-training wasn't enough
The unresolved question was when the really hard problems would fall. Human experts are the counterexample: Andrew Wiles thought about Fermat's Last Theorem for seven years. Critically, he could not solve everything of that difficulty in seven years — he could solve *one* such problem, and most hard problems have that character. Something about pre-training for general knowledge seemed unlikely to ever expand the circle out to the hardest rim. The natural question: humans think and reason, so can models be given the same capability?

### 02:15 — Adding the third axis: thinking time
The wheel is tilted into 3D and pushed to the side of the screen so a third axis can be added — thinking time. The research question becomes how to expand cones along that axis. Parascandolo notes this may look ridiculous today, but there was a period where giving a model more time produced the exact same answer: it emitted a response after a few milliseconds and had no notion of what to do with additional time. He also flags that progress had to be made one narrow thing at a time.

### 03:06 — Practical constraints: context length
Many practical problems are skipped, but one is highlighted: how long reasoning could even be. Against Wiles's seven years, models at the time had contexts of a few thousand tokens, maybe 8,000 — enough for at most a few seconds of reasoning. Even granting that models could be made to reason, the question of how that would actually happen within those limits was open.

### 03:39 — Choosing a substrate for test-time compute
A second open question was what reasoning would run on. There were many ways to spend test-time compute — a recurrent neural network taking many internal steps, for instance. Text turned out to work really well. The exploration that follows was Parascandolo's first project after joining OpenAI, and was one of the pieces of evidence that gave the team confidence to scale things up: what if you just ask models that were never trained to think, to think?

### 04:20 — Worked examples of elicited reasoning
Three GPT-3 examples, presented as silly by today's standards but useful as a marker of how far things moved. (1) A potatoes word problem — 29 bags plus 17 more — where the model answers "46 kilos," a category error as well as a counting one. Appending "let's think about it" before the answer stops the immediate response: the model emits extra text first and then sometimes reaches the right answer — not always, but "at least sometimes compared to never." (2) A clarinet, piano and dog counting question answered as "one"; adding "break it down step by step" walks the model through each item and yields the right answer. (3) An object list (chair, lamp, oven, and more) answered as 20 when the truth is 14 — and inspecting the model showed the probability of producing 14 was about 2%, essentially never. Adding the step-by-step instruction produces a long enumeration counting one item at a time and a better answer.

### 06:08 — Making it quantitative
The intuition needed to become measurable. The first plot shows what happens as you keep stacking instruction sentences — think step by step, break it down, do all the work, show all your work, make sure there are no mistakes — taking a model that could barely solve problems to one solving more and more by thinking longer. The companion plot is the average length of generated solutions under the same prompt ladder: near-nothing when simply asked to solve, then growing as instructions accumulate. A specific trick was forcing the output to begin with "First," so the model would not immediately answer and would instead adopt the mindset that a long list of steps was coming. As output length went up, accuracy went up with it.

### 07:16 — Coda
Since then many others have worked on this, OpenAI ran a big project, and there are further components that cannot yet be discussed. Parascandolo closes by characterizing this as very humble beginnings, one of many, offered as a counterweight amid a program of talks about the future.

## Notable Quotes
- "There's a saying that there's nothing more stale than yesterday's newspaper. Well, these slides are 5 years old."
- "There was a time where you would give a model more time to think and it would give you the exact same answer."
- "What turns out that text works really well... this is one of the pieces that gave us confidence to scale things up."
- "As the amount of text the model was outputting was increasing then the accuracy of the model was going up."

## Concepts Introduced
- [[Problem Difficulty Wheel]] — Visual model where angle encodes subject and radius encodes difficulty, used to picture what pre-training scaling does and doesn't reach.
- [[Thinking Time Axis]] — The third dimension added to the wheel, turning solvable regions into cones that grow with test-time deliberation.
- [[Test-Time Compute]] — Compute spent at inference rather than training; the substrate question was whether to spend it internally (recurrence) or externally (text).
- [[Chain-of-Thought Prompting]] — Appending instructions like "let's think about it step by step" to elicit intermediate reasoning text from models never trained to reason.
- [[Solution Length as Accuracy Proxy]] — The empirical finding that stacking instructions increases generated solution length, and accuracy rises along with it.
