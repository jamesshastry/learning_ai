---
type: Talk Notes
title: "End-to-End Security Research with a Language Model"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "98"
speaker: Milad Nasr
session_type: talk
video: https://youtube.com/watch?v=qgyWVXnIg6Y
tags: [ai-for-science, security-research, cryptanalysis, aes, agentic-research, coding-agents, idea-generation, llm-capabilities]
timestamp: 2026-08-13T00:00:00Z
---

# End-to-End Security Research with a Language Model

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Milad Nasr
**Video:** [YouTube](https://youtube.com/watch?v=qgyWVXnIg6Y)

## TL;DR
Two years ago a room of frontier-lab researchers predicted agents would take 2–5 years to do 90% of coding and more than 10 years to do 90% of end-to-end research; the speaker argues the second estimate was badly wrong. He presents work published that week in which Claude, driven by a research harness, performed genuine cryptographic analysis — producing a new academic attack on 7-round (reduced-round) AES at roughly 2^89 complexity versus the 2013 state of the art at 2^99, an empirically measured 200–800x speedup. The point is not that AES is broken (it is not) but that a language model went from idea to hypothesis to methodology to validated result largely on its own, generating over 3,000 ideas of which ~2,000 were applicable, ~200 novel, and 4 made the paper. Similar promising results are appearing in network security and privacy, so the bottleneck has shifted: execution is now cheap and the human time goes into verifying model output.

## Key Takeaways
- A 2-years-ago forecast among frontier-lab researchers put "agents do >90% of coding" at 2–5 years and "agents do >90% of general research" at >10 years; the coding estimate was roughly right, the research estimate was "very, very wrong."
- The claim is about *full* end-to-end research — idea, hypothesis, methodology, testing — not using LLMs as writing or coding tools, which even conservative security conferences already permit.
- The published result: a new attack on 7-round reduced AES with complexity around 2^89, versus 2^99 for the best prior algorithm (from 2013) and 2^128 for brute force. Empirically 200–800x faster.
- AES itself was **not** broken. Full AES is 10 rounds and standardized by NIST in 2001; reduced-round variants are the standard academic proving ground.
- The mechanism the model found exploits a structural property of the AES S-box: substitution inverts an input in a field, then scales and shifts it, so ratios in the shape are preserved under that scale-and-shift.
- The technique generalizes beyond AES — the team also produced attacks on Hawk (a post-quantum algorithm) and Leah. None of these changed anything deployed on the internet; they are academic achievements.
- Model research differs procedurally from human research: instead of thinking for weeks and then talking to colleagues, it generates many ideas and implements all of them to see which survive. "Ideas are cheap, execution is everything" inverts — ideas now matter more.
- Because 2^89 operations cannot actually be run, a harness was required: it proposes research ideas, consults other agents on whether an idea is good, implements, and iterates. The speaker expects this scaffolding may be unnecessary in future.
- Funnel numbers from the AES run: >3,000 ideas generated, >2,000 applicable to the problem, ~200 genuinely novel, 4 in the final paper — a lot of compute per result.
- The old belief was that LLMs could be novel *or* good but not both simultaneously; these results suggest that is starting to shift.

## Detailed Notes

### 00:02 — A forecast that aged badly
The talk opens with a framing anecdote from an event two years earlier, where researchers from top frontier labs tried to predict two milestones: when agents would do more than 90% of coding, and when they would do more than 90% of general research. The consensus was 2–5 years at best (more than 5 on average) for coding, and more than 10 years for end-to-end research. The speaker concedes the coding estimate was only somewhat off, but argues the research estimate was dramatically wrong, and the rest of the talk is his evidence.

### 01:00 — What "LLM research" means here
He is careful to distinguish this from LLM-as-tool. Many conferences, including security venues that are "very, very conservative," now permit some LLM assistance. What he is testing instead is the full loop: having an idea, forming a hypothesis, devising a methodology to test it, and going beyond. He acknowledges that many people doubt this is possible and that he was one of them two years ago.

### 01:54 — The result: Claude does cryptographic analysis
That week the team published work showing Claude can perform cryptographic analysis — specifically, finding flaws in cryptographic algorithms, including a new attack on the symmetric algorithm AES. He stresses that neither he nor his co-author Nicholas Carlini has the personal capability to produce this attack: Carlini's background is systems security and more recently ML security, his own is network security and now ML security. Two people, a copy of the internet, and a set of coding agents should not, on paper, be enough to attack a cryptosystem of this stature.

### 03:09 — AES background and the honest caveat
A quick primer: AES was standardized by NIST in 2001, is iterative with 10 rounds, and takes an input and a key. Each round applies substitution (an S-box mapping inputs to outputs), permutation that moves bits around, and addition of a key-derived function. He then states plainly that they did not break AES — if someone breaks AES, they break the internet. The work targets a reduced-round variant of seven rounds, which academics study precisely because it is more tractable.

### 04:23 — The numbers
Brute-forcing every key against 7-round AES costs roughly 2^128 operations, more time than the sun has left. The best existing algorithm, from 2013, is around 2^99 — call it a couple hundred thousand years. This is a well-studied problem, not a neglected one. Their attack lands at around 2^89, "depending on how you actually count it," with empirical evaluation showing a 200–800x speedup — bringing it down to something on the order of a thousand years, which he wryly notes may not matter much practically.

### 05:44 — How the attack works
Attacks on crypto algorithms generally look for relationships between input and output without running the algorithm itself. AES's substitution step takes an input, inverts it in a field, then scales and shifts it. The geometric intuition: if you scale and shift an object, the ratios within its shape are preserved. The model recognized that AES S-boxes have this property and used it to attack the algorithm. He compresses a "very, very complicated" method into two minutes and points listeners to the paper.

### 06:40 — Generalization to other cryptosystems
The approach is not AES-specific. The team also obtained attacks on Hawk, a post-quantum algorithm, and Leah, used in other countries. None of these attacks changed anything about deployed internet security — they are academic achievements.

### 07:04 — Human research process vs. model research process
If he had attempted this himself, he would have thought for a few weeks, produced a handful of ideas, talked to colleagues, narrowed down, and implemented. The model does something structurally different: it generates a very large number of ideas and, rather than consulting people, implements all of them to see which work. He offers the resulting inversion of the old adage — ideas used to be cheap and execution everything; now ideas may matter more, because the model executes very fast.

### 07:49 — The harness and the idea funnel
AES is awkward for the "just implement it" approach because you cannot run a 2^89 algorithm. So they built a harness that proposes research ideas, has the agent consult other agents on whether an idea is promising, then implements and iterates. He views the harness as a current necessity rather than a permanent one. A slide shows the branching idea tree starting from the instruction "go beat AES." The funnel: more than 3,000 ideas, more than 2,000 applicable, around 200 actually novel, and only four that reached the paper — a large compute spend per usable result.

### 09:21 — Is this just because crypto is hard for humans?
He anticipates the objection that the result only looks impressive because he and his co-author are not cryptographers. He grants the possibility, but notes they showed the results to actual cryptographers who found them interesting. Beyond crypto, the team is applying the same approach across security research — network security through privacy — where he does have background, and reports promising results in all of them. Notably, most of their own time is now spent verifying what the model produced.

### 10:18 — Novel and good at the same time
He closes on the standing belief that a result requires being novel and good simultaneously, and that LLMs could manage one or the other but not both at once. These results, he suggests, indicate that belief is starting to move.

## Notable Quotes
- "We were kind of wrong on the coding, maybe not that much, but we were I'm going to show you we were maybe too very, very wrong on that."
- "I just do for clarification, we didn't break AES. If someone breaks AES kind of it they break internet."
- "We used to say ideas were cheap and the execution is everything. Now is maybe ideas is more important and execution model can do it very, very fast."
- "We are spending most of our time verifying the results."

## Concepts Introduced
- [[End-to-End LLM Research]] — a model driving the full research loop from idea and hypothesis through methodology, implementation, and result, rather than acting as a writing or coding assistant.
- [[Reduced-Round AES Cryptanalysis]] — attacking a shortened variant of AES (7 of 10 rounds) as the standard academic proxy for progress against the full cipher.
- [[AES S-Box Scale-and-Shift Structure]] — the property that AES substitution inverts an input in a field then scales and shifts it, preserving internal ratios; the structural hook the model exploited.
- [[Research Harness]] — agent scaffolding that generates research ideas, has other agents judge them, implements the survivors, and iterates, needed when a candidate attack is too expensive to simply run.
- [[Idea Funnel]] — the observed yield curve of agentic research: >3,000 ideas to >2,000 applicable to ~200 novel to 4 published.
- [[Verification Bottleneck]] — the shift of human effort from producing results to checking model-produced results once execution becomes cheap.
