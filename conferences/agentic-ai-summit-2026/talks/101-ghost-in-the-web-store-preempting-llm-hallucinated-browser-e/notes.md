---
type: Talk Notes
title: "Ghost in the Web Store: Preempting LLM Hallucinated Browser Extension Supply Chain Attacks"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "101"
speaker: Mohamed Nabeel
speaker_org: Palo Alto Networks
session_type: talk
video: https://youtube.com/watch?v=kWDyTrGL2Ck
tags: [llm-hallucination, browser-extensions, supply-chain-security, web-security, agentic-browsing, slopsquatting, threat-monitoring]
timestamp: 2026-08-13T00:00:00Z
---

# Ghost in the Web Store: Preempting LLM Hallucinated Browser Extension Supply Chain Attacks

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Mohamed Nabeel (Palo Alto Networks)
**Video:** [YouTube](https://youtube.com/watch?v=kWDyTrGL2Ck)

## TL;DR
As LLMs and agents become the primary consumers of the web, the security question shifts from protecting humans who browse to building a web that protects agents — and by extension the humans behind them. This talk focuses on one concrete instance of that shift: LLMs confidently recommending browser extensions that do not exist, were deleted, or were flagged as malware. Because extensions hold excessive permissions (session tokens, cookies, effectively a front row seat to the operating system), a hallucinated recommendation is a ready-made supply chain attack: the attacker never breaks in, they simply register the ghost name the model keeps suggesting. The speaker maps three "hallucination prone zones" driving this (extension proliferation at ~20,000/month, mass deletions that snapshot-trained models never see, and unbranded extensions), and reports that after monitoring highly hallucinated extension names, about a dozen were subsequently registered and used for malicious activity.

## Key Takeaways
- Existing hallucination research and benchmarks mostly measure summarization accuracy, not hallucinations over supply chain artifacts like package or extension names — a real gap for security.
- Hallucinated-artifact attacks are already documented for PyPI and npm packages, and the speaker's team recently extended the finding to hallucinated domain names; browser extensions are the next surface.
- Browser extensions are an especially dangerous target because they carry excessive permissions and can see session tokens and cookies; a compromised extension gives attackers effectively front-row access to the user's operating system.
- The attack is "deceptively simple": attackers don't break into the system, they trick the AI into recommending a name they control and walk through the front door.
- Hallucination prone zone 1 — recency: roughly 20,000 new extensions appear per month, a volume that previously took a full year; LLMs are poor at recency and fill the gap by being helpfully wrong.
- Hallucination prone zone 2 — deletions: thousands of extensions are removed in the same period, but LLMs are snapshot learners and continue to believe deleted extensions still exist.
- Hallucination prone zone 3 — branding: extensions without a recognizable brand give the model little to anchor on, increasing fabrication.
- Real hallucinated recommendations included extensions that once existed but were deleted, several of which are marked as malware in the store, plus unclaimed names the model confidently told users to install.
- After scoring and monitoring the highest-hallucination extension names, about a dozen were registered and used for malicious activities — evidence the attack is being executed, not just theorized.
- Practical guidance: never blindly trust extension recommendations from a chatbot or browser; hallucination is inherent to LLMs and will not go away, so fact-checking has to be permanent.

## Detailed Notes

### 00:02 — Framing: building a web that protects agents
The speaker introduces himself as a researcher at Palo Alto Networks working in web security, and frames the motivating shift: the protections built over years assumed humans browsing the web, but with the proliferation of LLMs and agents it is increasingly agents doing the browsing. The research question becomes how to build a web that protects agents, which in turn protects the humans they act for. Today's talk narrows that to AI hallucinations specifically on browser extensions, with the browser positioned as the new operating system and therefore an attack surface worth understanding in detail.

### 01:16 — What the audience already knows, and what research misses
A quick show of hands confirms nearly everyone has seen a chatbot confidently assert a false fact. The speaker notes that hallucination severity varies with the question asked, and that most existing research — including the benchmarks — targets hallucination in summarization rather than in supply chain security or related artifacts. The talk's stated goal is to hunt for these "ghosts" in browser extensions before attackers bring them back to life.

### 02:08 — The Mars sunset anecdote
A personal aside illustrates the failure mode. His young daughter asked what color a sunset would be seen from Mars; he asked his favorite chatbot, which beautifully described a red sunset with atmospheric flourishes. The answer was wrong — the Martian sunset is blue. The model generalized Earth sunsets and the well-known red Martian sky to deduce red, ignoring the physics: red has a longer wavelength and passes through the dust particles, while shorter-wavelength blue scatters toward the observer, which is why rover photographs show blue. The point is that the wrong answer was fluent and confident, and he has double-checked answers ever since.

### 03:42 — Hallucination as a live security problem
Hallucination in security is not hypothetical. Prior research has shown LLMs hallucinating PyPI and npm package names, and the speaker's group recently published work on hallucinated domain names. Browser extensions raise the stakes because of their permission model: extensions routinely hold excessive permissions and can read session tokens and cookies, so compromise hands attackers a front row to the user's operating system. He emphasizes the simplicity of the resulting attack — no intrusion is required, only tricking the AI into escorting the user through their own front door.

### 04:31 — Three hallucination prone zones
The problem is rooted in how LLMs work, and the speaker identifies three zones where model behavior degrades. First, recency: AI has driven a proliferation of extensions, with roughly 20,000 created per month where that used to be a year's output, and models handle recency badly, hallucinating in an effort to be helpful. Second, deletion: thousands of extensions are removed over the same period, but models are snapshot learners with no notion of deletion, so they keep asserting that removed extensions exist. Third, branding: many extensions have no brand identity to anchor recall, which further encourages fabrication.

### 05:32 — Real hallucinated extensions and observed exploitation
He walks through concrete findings. One set consists of real extensions that were hallucinated as installable but have in fact been deleted, with many of them marked as malware in the extension store. A second set consists of unclaimed names the model confidently recommends, which attackers can simply register and weaponize. The third set is the ongoing monitoring effort: the team rescores and tracks the most heavily hallucinated extension names, and after the study observed roughly a dozen of those names being registered and used for malicious activities.

### 06:11 — Closing guidance
The takeaway is blunt: do not blindly trust extension recommendations coming from browsers or chatbots. Hallucination is inherent to LLMs and will not be engineered away, so fact-checking recommended artifacts has to be a standing habit rather than a temporary workaround.

## Notable Quotes
- "Now it's not the humans who are browsing the web that's for which we've been building protections over the years."
- "Attackers don't need to break into your system. They just need to trick the AI to get through your front door."
- "LLMs are snapshot learners. They don't have an understanding of deleted extensions. They think they are already still existing."
- "The hallucination will never go away... You will have to always fact check what you get."

## Concepts Introduced
- [[Hallucinated Package Supply Chain Attack]] — An attack where adversaries register artifact names that LLMs confidently but wrongly recommend, so the model itself delivers victims to attacker-controlled code.
- [[Hallucination Prone Zone]] — A regime (recency, deletion, weak branding) where an LLM's training and retrieval characteristics make fabrication of artifact names systematically likely.
- [[Browser Extension Attack Surface]] — The security exposure created by extensions' excessive permissions and access to session tokens and cookies, making a single bad install equivalent to broad system access.
- [[Snapshot Learner]] — A model whose knowledge is frozen at training time, so it cannot represent deletions or newly created artifacts and asserts stale state as current.
- [[Preemptive Hallucination Monitoring]] — Scoring and continuously tracking the artifact names an LLM most often hallucinates so that malicious registrations can be caught before or as they occur.
