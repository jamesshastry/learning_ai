---
type: Talk Notes
title: "Deepfakes and More: How Agents with New Tools Can Mitigate and Provide More Context"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "123"
speaker: Chris Bregler
speaker_org: Google
session_type: talk
video: https://youtube.com/watch?v=bl_z3_WYI-w
tags: [deepfakes, misinformation, provenance, c2pa, media-literacy, ai-safety, agents, trust-and-safety]
timestamp: 2026-08-13T00:00:00Z
---

# Deepfakes and More: How Agents with New Tools Can Mitigate and Provide More Context

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Chris Bregler (Google)
**Video:** [YouTube](https://youtube.com/watch?v=bl_z3_WYI-w)

## TL;DR
Bregler argues that the deepfake-detection framing the research community has organized itself around — collect fake images, collect real images, train a discriminator, repeat when the next generative model ships — is aimed at the wrong target. Google's own tracking of user-flagged problematic visual media (work led by Nick Dufour and colleagues) shows generative-AI fakes are still a small fraction of the problem; roughly half of harmful cases involve unmodified pixels that are simply relabeled with false context, where a deepfake detector correctly returns "real" and is therefore useless. The response Google is building is a verification agent — Backstory, now at version two — that fuses reverse image search, inferred provenance, asserted provenance (C2PA, SynthID watermarks), and internal undisclosed detectors to reconstruct an image's history in seconds rather than the hours or days an investigative journalist would need. Bregler frames this within Google's three pillars (media literacy, responsible generation, AI safety) plus reactive policy enforcement, and closes by insisting the root causes are social-scientific rather than technical, pointing at Berkeley sociology and AI-for-deliberation systems like the Habermas Machine and Polis.

## Key Takeaways
- Reuters data shows trust in online media declining globally regardless of accuracy efforts; Finland ranks highest, which Bregler attributes to information-literacy education starting in kindergarten.
- In Google's tracking of user-flagged manipulated media, deepfakes (blue curve) are dwarfed by "cheap fakes" — including Photoshopped missiles used by Iranian state media a decade before Gen AI.
- Normalized to 100%, Gen AI is still a small fraction of flagged cases; about half involve completely unmodified pixels where only the claimed context is false.
- Concrete miscontextualization examples: a 2020 accidental fertilizer-depot port explosion recirculated as Iran or Gaza; Russian aircraft over a Moscow military parade 10 years ago recirculated as being over Kyiv.
- The detector arms race is real but slower than predicted — security theorists forecast eight years ago that the community would lose it within six months, and Bregler is "still waiting."
- Google runs research aimed at staying outside the arms race, e.g. reverse-engineering the prompt and noise maps behind a generated image (co-author Aminesh Sud was in the audience) to be more zero-day-robust.
- Google's strongest detectors are deliberately unpublished to deny adversaries information, but are deployed across Google and YouTube surfaces; there is now a Cloud API for vetted trusted partners, plus a deepfake alerting service for creators and everyday users.
- Provenance work spans inferred provenance (reverse image search, indexing the whole web, ~15 years old) and asserted provenance (C2PA crypto ledgers on Google camera phones, SynthID invisible watermarks) — but C2PA prevalence is still low, so detectors remain necessary.
- Backstory v2 goes beyond a Gen AI classifier: for a claimed "students polluted this lake" photo it verifies the trip happened but the pollution claim is generated; for a shark-on-flooded-street image it identifies a real shark photographed off the South African coast ~20 years ago composited onto a street that is not hurricane-era Miami.
- Google runs agent-specific product policies with pre-launch testing, safety engineering, continuous monitoring, and external partnerships across all agentic flows.

## Detailed Notes

### 00:02 — Google's mission and the information-quality frontier
Bregler opens by placing the work inside Google's founding 1999 mission of making the world's information accessible, which he reads today as two commitments: information quality (accurate, trusted information on the web) and an AI-safety frontier that now includes agent safety. Despite having AI "from the get-go," a Reuters study shows trust in online media declining even where accuracy is high. Trust is uneven across countries — Finland highest, the US in the middle — and he credits Finland's kindergarten-level information-literacy education. Google's response is framed as three pillars, with media literacy first: build tools that let users apply a critical mind to what they see rather than having a platform arbitrate truth.

### 01:43 — "We don't arbitrate the truth": user-facing context tools
The familiar three-dot "about this result" affordances, now being absorbed into AI Mode, exist so that a user who wants to know more gets more, while society forms its own opinions. Bregler distinguishes this proactive, long-term investment from the reactive "after the fact" work that kicks in when a specific deepfake or manipulated image creates acute risk of societal harm.

### 02:41 — What the flagged-media data actually shows
Citing a paper from Nick Dufour and colleagues, Bregler presents Google's tracking (with partners) of visual and text content that users flag as problematic. Deepfakes have been culturally salient since 2018 but stayed relatively rare until recently; the trend is rising, yet the yellow and red curves — non-deepfake cheap fakes — dominate the blue deepfake curve. Cheap fakes include Iranian state Photoshop work adding a fake missile to a real missile-launch photo ten years ago. He also offers a heuristic: an image with a shark or dolphin in it almost certainly doesn't need a detector, it's fake by prior.

### 04:01 — Zelensky, pre-bunking, and societal resilience
The Zelensky surrender deepfake — pushed out after Russian forces took a TV station during the invasion of Ukraine — is his case study for non-technical mitigation. Because the Ukrainian government had invested in information literacy and pre-bunking, preparing society that deepfakes were coming, nobody took the video seriously and no detector was needed. Society is more resilient than assumed, but detector research still matters.

### 04:41 — The arms race, and research that tries to sit outside it
The standard detection recipe — gather Stable Diffusion and other Gen AI images plus real images, train a discriminator — breaks weekly as new generators ship, forcing a continuous retraining workflow and an explicit arms race. Google publishes research on approaches that are more invariant to that race, such as reverse-engineering the prompting and noise maps behind a generated image (co-author Aminesh Sud present in the room), aiming for zero-day robustness. He notes that security theorists predicted eight years ago that defenders would lose the race within six months; eight years later the toolbox is still large. The strongest internal detectors and signals are intentionally unpublished to avoid informing adversaries, though they run behind every Google and YouTube surface. Adjacent deployments: an identity-protection service that alerts creators and users when they appear to have been deepfaked, first-mover election-ads policy for Gen AI disclosure, and a Cloud API announced at I/O that companies can apply to use as trusted partners.

### 07:15 — The real battle is context, not pixels
Bregler zooms out from the deepfake-detection paper-and-competition ecosystem that absorbs many PhD students' time and argues the battle is elsewhere: the question is not "is this fake or real" but "is this trusted, and what is the context?" Rescaling Dufour's data to 100% shows Gen AI is still a small slice, while roughly half of cases involve entirely unmodified pixels. Examples: an explosion clip claimed as Iran or Gaza that is actually a 2020 accidental fertilizer-depot explosion in a port; Russian aircraft claimed over Kyiv that were over Moscow at a military parade ten years earlier. A deepfake detector correctly labels these real, which is exactly why it is useless here. Doing this verification at scale is hard — today it is the province of trained investigative journalists spending hours or days per article.

### 08:50 — Inferred and asserted provenance
Two complementary provenance regimes. Inferred provenance reconstructs origins and context from the indexed web — Google invented reverse image search roughly 15 years ago and covers other platforms; circling a friend's UFO photo returns prior labelings ("this was also labeled as a cloud") without adjudicating fake versus real. Asserted provenance, which Google has been leading and partnering on for about three years, attaches history at capture time: the C2PA standard with Adobe, Microsoft, and others, implemented on Google camera phones so a photo carries a crypto-ledger attestation, with transparent additional entries when a Gen AI touch-up (e.g. glare removal) is applied; SynthID adds invisible watermarks. Adoption is lifting off but prevalence is still small, so provenance-independent detectors remain necessary — the practical situation is a messy mix requiring you to look everywhere.

### 10:55 — Backstory: an agent that fuses every signal
This is where agents come in. Google began building the agent a few years ago, released version one last summer, and has just released version two; it consumes all sources and signals rather than running a single Gen AI classifier. On a viral photo claiming California students polluted a lake on spring break, it establishes the trip did happen but the pollution is generated. On the shark image, a Gen AI detector says "not generated" — correctly — while Backstory identifies a real shark photographed roughly 20 years ago off the South African coast by a shark researcher, overlaid onto a street that is not Miami during the hurricane. The user and the agent can jointly investigate in seconds rather than hours or days. Bregler invites the audience to sign up as trusted testers via the website on the slide and mentions worldwide information-literacy events; evaluations comparing against other models are forthcoming (he declines to name competitors).

### 12:44 — Agent safety policy and the proactive/reactive split
Google works with civil society and academics on AI safety — Bregler notes the DeepMind and Google presence at the summit and references Dawn Song's morning keynote. For agents specifically there are product policies, pre-launch testing, safety engineering, continuous monitoring, and partnerships, applied across all agentic flows. He summarizes the posture: media literacy, responsible generation, and AI safety are proactive; after-the-fact policy enforcement is reactive and feels like emergency-room or firefighting work that treats symptoms.

### 14:02 — Root causes are social science, not just detection
Closing at Berkeley, Bregler argues the root causes are not a technical problem and not reducible to labeling content good or bad — they are social-scientific. He cites a recent UC Berkeley workshop with Raka Ray, Caitlin Rosenthal, and other faculty, and Arlie Hochschild's fieldwork traveling from Berkeley to Lake Charles, Louisiana, where residents hold a different account of reality and of why the American dream is unreachable — her "deep stories." The forward-looking opportunity is social science plus AI: reframing, bridging, and deliberation systems, with the Habermas Machine and Polis as reference points, aimed at holistic societal health rather than preventing one policy violation in the current hour. He closes by acknowledging Reena Jana of trust and safety and Aminesh Sud in the audience.

## Notable Quotes
- "You're not lying with the pixels. You're lying with the context. And your deep fake detectors are completely useless."
- "It's not you should ask is this fake or real? You should actually ask is this trusted? What's the context?"
- "Security theoreticians eight years ago already predicted we as a community will lose the arms race in six months. I'm still waiting for that. It's eight years later."
- "The root causes is not a technical problem alone and it's not just detecting this is bad this is good. The root causes is social science."

## Concepts Introduced
- [[Cheap Fake]] — Low-tech manipulated or miscontextualized media (Photoshop, relabeling) that outnumbers Gen AI deepfakes in flagged content.
- [[Context Manipulation]] — Deception using entirely unmodified pixels by attaching a false time, place, or claim; invisible to deepfake detectors.
- [[Inferred Provenance]] — Reconstructing an image's origin and prior uses from web-scale indexing and reverse image search.
- [[Asserted Provenance]] — Capture-time cryptographic attestation of media history, e.g. the C2PA standard and SynthID watermarks.
- [[Backstory]] — Google's media-verification agent (v2) that fuses detectors, provenance, and web evidence to return an image's full context in seconds.
- [[Deepfake Detection Arms Race]] — The retrain-per-new-generator treadmill that motivates generator-invariant detection research.
- [[Pre-bunking]] — Preparing a population in advance for expected manipulated media, as Ukraine did before the Zelensky surrender deepfake.
- [[AI-Assisted Deliberation]] — Using AI for reframing, bridging, and deliberation (Habermas Machine, Polis) to address the social root causes of misinformation.
