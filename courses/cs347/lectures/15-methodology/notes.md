---
type: Lecture Notes
title: "Methodology"
course: CS 347 HCI Foundations & Frontiers
university: Stanford
lecture_id: "15"
slide_url: https://stanfordhci.github.io/cs347-fall-2026/assets/slides/15-methodology.pdf
tags: [hci, research-methods, methodology, evaluation, experiments, ethnography, computational-social-science, critical-theory, validity, ways-of-knowing]
timestamp: 2026-11-18T00:00:00Z
---

# Methodology

**Course:** CS 347 HCI Foundations & Frontiers
**Slides:** [PDF](https://stanfordhci.github.io/cs347-fall-2026/assets/slides/15-methodology.pdf)
**Source:** Slides only (no recording published)
**Readings:** Simon, *The Sciences of the Artificial*, Ch. 5 (1970)

## TL;DR
HCI is not unified by a method. It is unified by a shared interest in a topic, and that interdisciplinarity gives the field six methodological orientations: systems, experiments, ethnography, design, computational social science, and (critical) theory. Each answers a different kind of question, so the lecture argues against dismissing other methods ("your stuff is terrible") and for matching method to question. The second half is a practical recipe for evaluating technical and design work. Start from your thesis, map it onto one of three claim structures (x > y, there exists an x, "x, really?"), and let the claim dictate the evaluation. The lecture closes by asking whether technology precedes theory or the reverse, and whether HCI should orient toward creating or toward critiquing.

## Key Takeaways
- **HCI is bound by topic, not method.** Math has formal proof, applied physics has measurement, psychology has experiments, and anthropology has ethnography. HCI has none of these as its defining method [slides 5-6]. The upside is many lenses on a problem. The downside is that choosing the right one is not obvious.
- **Each method has a goal, a strength, and a characteristic weakness.** Systems expand the frontier of interaction but rarely give behavioral insight. Experiments prove causation but generalize poorly. Ethnography understands lived experience but is descriptive. Design combines elements but a combination is not an idea. Computational social science works at scale but risks "drive-by social science." Critical theory reframes literatures but demands heavy iteration on writing.
- **Match the method to the question.** Each method is "best at answering only some questions" [slide 37]. Graduates should reject sophistic claims that a method is "good," "bad," or "always required."
- **"How would we evaluate this?" is a problematic framing.** It implies the idea is right but unprovable, or that evaluation is separate from the idea's validity. If you can state the thesis precisely you can design the evaluation. If you cannot, you cannot [slide 39].
- **A three-step recipe: thesis, claim, evaluation.** Articulate what is new and matters. Map it to a claim structure (x > y, there exists x, "x, really?"). Each claim implies an evaluation design [slides 40-45].
- **Experimental correctness has three validities, and current practice is under strain.** Internal, external, and ecological validity frame what an experiment can show. Only 49% of CHI papers that shared data and code fully reproduced, and an AI agent passed 99.8% of attention checks [slide 18].
- **Technology and theory co-evolve.** Sketchpad predated direct manipulation theory, and perceptual psychology preceded principled visualization design. The field must decide whether to create or to problematize, and do both humbly [slides 46-47].

## Detailed Notes

### Framing: HCI's interdisciplinarity and the question of method [slides 2-8]
The lecture opens with a recap of the previous lecture. Cognitive models (model human processor, GOMS, KLM) are computational proxies for human behavior but can err out of domain. Generative AI simulation widens modeling reach at the cost of black-box error. Embodied and distributed cognition and Yerkes-Dodson round out the broader theory toolbox [slide 3]. Logistics (Quiz 4, final exam, Thanksgiving break) are skipped here.

It then revisits the "HCI interdisciplinarity" diagram. The view before the course was "HCI is design process-iterated product." After the course, an algorithm paper, a design paper, a qualitative paper, a critical theory paper, an EE/ME paper, or a field experiment can each be HCI [slide 4]. The slide diagram places design, theory, engineering, and psychology/social science around HCI. Fields are often defined by method, but HCI is "bound together by a shared interest in a topic" [slides 5-6]. Today's question is "Which is the best method for HCI?", structured as common methodologies, how to select one, and why not every effort needs a user study [slide 8]. The framing text is the book *Ways of Knowing in HCI* (Olson and Kellogg, eds., 2014) shown on slide 9.

### Systems [slides 10-13]
- **Goal:** develop a novel interactive system that expands the frontier of how interaction might work. Earlier examples recapped: Interactive Exploded Views, muscle input (an sEMG wristband for gestures such as pinch, tap, swipe), and Teddy (sketch-based 3D modeling) [slide 12].
- **Strength:** inspires and invents new visions of interaction.
- **Challenge:** the line between a genuinely new idea and advanced development blurs if not careful. Systems rarely provide novel behavioral insight [slide 13].

### Experiments [slides 14-18]
- **Goal:** demonstrate a causal relationship underlying behavior. The slide pairs CS and psychology as the founding parents of HCI. Examples drawn from earlier lectures: the privacy paradox (people profess to care about privacy but give it up in practice, so transparency and control alone are not enough) and parallel prototyping [Dow et al. 2010], which contrasted serial and parallel prototyping conditions [slide 16].
- **Strength:** proves causation, i.e. what affects what.
- **Challenge:** limited generalizability outside the experimental context, plus replicability issues [slide 17].
- **Three validities:** *internal* (is the causal story proven within the experiment, with no unaccounted confounds?), *external* (do results hold for other subjects, settings, and measures?), and *ecological* (do results generalize to the real world, a subtype of external validity).
- **Experiments today [slide 18]:** among CHI papers that shared data and analysis code, only 49% fully reproduced [Iarygina, Hornbaek, and Mottelson 2026]. For internal validity, "is your participant human?" An AI agent passed 99.8% of attention checks and could infer the hypothesis and produce data confirming it [Westwood 2025, PNAS].

### Ethnography [slides 19-22]
- **Goal:** understand, through participation, how people experience what they do [Dourish 2014]. The slide announces "Anthropology has joined your party!" Examples recapped from earlier lectures: industry ML teams struggling with fairness work [Holstein et al. 2019], Schon's reflective practitioner (1984), and Hutchins' distributed cognition (1995), which came from ethnography on Navy ship navigation bridges [slide 21].
- **Data gathering:** participant observation and semi-structured interviews. **Analysis:** many approaches, for example grounded theory.
- **Strength:** "Ethnography revels in particulars" [Dourish 2014]. It aims for generalization rather than abstraction.
- **Challenge:** focuses on descriptive theories, and is a poor fit for testing causal theories [slide 22].

### Design [slides 23-26]
- **Goal:** "The transformation of existing conditions into preferred ones" [Simon 1969], integrating behavioral and technical knowledge into a new viewpoint. This is the thread connecting to the assigned Simon reading. Examples shown: Jeremijenko's LiveWire (1995), the FairFare rideshare tool (Calacci et al.), and the Prompt Camera from earlier lectures [slide 25].
- **Strength:** combines diverse elements into a novel whole, where the enabling insight need not be technical.
- **Challenge:** "a combination of elements != a new idea." To drive a frontier there must be a new animating idea or thesis that drives the combination [slide 26].

### Computational social science [slides 27-31]
- **Goal:** answer questions about human behavior using large-scale observational or experimental data, usually via technology platforms. Two motivations: (1) a "new microscope" that lets platform data answer longstanding behavioral-science questions, and (2) understanding how technology-mediated interaction changed relationships with each other and the world [slide 29].
- **Examples recapped [slide 30]:** social media and well-being or job hunts (Burke and Kraut 2016; weak versus strong ties), Microsoft's study of meeting email-multitasking [Cao et al. 2021], algorithm audits (systematically querying an algorithm to infer its opaque workings), and a field experiment where a browser extension reranked 1,256 participants' real X feeds during the 2024 US campaign [Piccardi et al. 2025]. Out-party animosity shifted by more than 2 points on a 100-point scale in both directions, with no detectable difference by party.
- **Strength:** observation and experimentation at scale make previously impractical research possible.
- **Challenge:** "drive-by social science," meaning analyses disconnected from domain expertise or theory [slide 31].

### (Critical) theory [slides 32-35]
- **Goal:** arguments that dissect, probe, and build out the assumptions underlying HCI. Examples: Feminist HCI [Bardzell 2010], which asks us to view supposedly genderless constructs such as "the user" as implicitly gendered, and "Yesterday's tomorrows" [Bell and Dourish 2007], which notes ubicomp's vision is a future from 1991 and asks what it should be today [slide 34].
- **Strength:** reframes a complex literature or surfaces underlying issues.
- **Challenge:** effective synthesis needs many iterations and colleague feedback. Unlike other methods, where the hard thinking happens up front, "the writing is where you do the difficult thinking" [slide 35].

### Selecting a method: "Your stuff is terrible" [slides 36-39]
The deck now shifts to designing an evaluation, "mostly focused on technical and design contributions" [slide 36], credited to the faculty instructor of CS 197. The methods embody different epistemic standards, which creates tension: "we can't trust it if it's not observed in the wild," "...if we cannot perform causal inference with a clear mechanism," "...if it wasn't measured quantitatively," "...if it's not deeply exposed to lived experiences" [slide 37]. The advice is to stop taking potshots and match method to question. Technical and design projects were repeatedly "hammered for poor evaluation" even though they were not trying to investigate human behavior [slide 38]. The "but how would we evaluate this?" attitude is itself a problem (see Key Takeaways) [slide 39].

### Thesis, claim, evaluation [slides 40-45]
1. **Articulate your thesis [slide 40-41]:** what is new and matters? Examples: prior work says behavior change is motivated by quantitative data visualizations, and the thesis is that data-driven narratives can motivate it. Prior work says participatory design brings marginalized stakeholders to the table, and the thesis is that gaps remain because such members can be alienated. Prior work says debugging asks "what is the value of this variable?", and the thesis is that it should ask "why did this happen?"
2. **Map onto a claim [slides 42-43]:** *x > y* (approach x beats y at the problem), *exists x* (it is possible to build an x meeting criteria that was impossible before), or *x, really?* (theory and assumptions suggest x, but x is not necessarily true). The narrative-visualization thesis is "exists x" (it could have been x > y had it claimed narratives are better). Participatory design is "x, really?" (it does not live up to its potential). The debugging thesis is x > y.
3. **Claims imply evaluation designs [slides 44-45]:** x > y means testing x against y on a representative task set. Exists x means demonstrating that your approach achieves x. "x, really?" means demonstrating bounds inside or outside of which x fails. Worked results: demonstrate narrative-driven behavior change has impact; demonstrate conditions under which participatory design alienates stakeholders; compare "why" versus "what" debugging by bugs fixed, time, and so on.

### Do things precede theory? [slides 46-47]
Citing Carroll and Kellogg 1989 and Zimmerman and Forlizzi 2014, the lecture asks whether theory advances are limited by technology. Sketchpad long predated the theory of direct manipulation, Engelbart's mouse had to exist before experiments could show it was a good design, and each new social platform launches a wave of papers. The converse: perceptual psychology had to be learned before effective visualization could be explained succinctly. Slide 47 sets "creation" against "critique" and asks how to walk both paths humbly. Slide 48 lists free Stanford-accessible further reading on each method (ethnography, grounded theory, action research, research through design, surveys, crowdsourcing, eye tracking, log data, field deployments, agent-based modeling, and others).

### Summary [slide 49]
Systems engineer a thing, experiments prove a causal thing, ethnography understands a thing, design crafts a thing, computational social science analyzes a thing, and (critical) theory thinks a thing. Derive your evaluation from the thesis via the claim.

## Concepts Introduced
- [[Ways of Knowing in HCI]] — the view that HCI draws on several methodological orientations, each with its own epistemic standard
- [[Systems Research in HCI]] — building novel interactive systems to expand the frontier of interaction
- [[Controlled Experiment]] — method for demonstrating causal relationships underlying behavior
- [[Internal Validity]] — whether the causal story is proven within the experiment, free of confounds
- [[External Validity]] — whether results generalize to other subjects, settings, and measures
- [[Ecological Validity]] — whether results generalize to the real world; a subtype of external validity
- [[Ethnography]] — understanding how people experience what they do through participation
- [[Grounded Theory]] — an analysis approach for qualitative data, named as one option for ethnographic analysis
- [[Design as Research Method]] — combining behavioral and technical knowledge to transform existing conditions into preferred ones
- [[Computational Social Science]] — answering behavioral questions with large-scale platform data
- [[Drive-By Social Science]] — large-scale analyses disconnected from domain expertise or theory
- [[Critical Theory in HCI]] — arguments that probe the assumptions underlying HCI
- [[Thesis-Claim-Evaluation Framework]] — derive an evaluation from the thesis by mapping it onto a claim structure
- [[HCI Claim Structures]] — x > y, exists x, and "x, really?"
- [[Reproducibility in HCI]] — whether published HCI results reproduce from shared data and code

## Connections to Other Lectures
- **Lecture 14 (Cognitive Models):** the recap lecture; models like GOMS and KLM are one more lens, and their out-of-domain errors parallel the external-validity concern.
- **Lectures 04-05 (Design Cognition, Design Process):** the design method here (Simon's "preferred conditions") builds on those; parallel prototyping [Dow et al. 2010] reappears as an experiment example.
- **Lectures 07 and 09 (Social Media, Societal Computing):** source of the computational social science examples (well-being, algorithm audits, feed reranking field experiment) and the critical theory examples.
- **Lecture 01 (Ubiquitous and Tangible Computing):** privacy paradox and "Yesterday's tomorrows" critique of ubicomp's vision.
- **Lectures 10 and 06 (Human-Centered AI, Design Tools):** FairFare, industry fairness ethnography, and the Prompt Camera trace back to these themes. Generative AI participants threaten survey validity (Westwood 2025).
- **Lecture 02 and 11 (Input, Programming and Toolkits):** muscle input, Teddy, and "why" versus "what" debugging are systems and x > y examples.
- **Other courses:** cme295 (LLMs) and cs329z (agents) for LLM-simulated participants and agent evaluation; the claim-to-evaluation mapping parallels benchmark design, and the knowledge-graph concept "Scientific Reproducibility Crisis" is a nearby concern.

## Open Questions
- How should experimenters detect or exclude AI agent participants in online studies, given a 99.8% attention-check pass rate?
- When is a systems paper's "exists x" claim sufficiently demonstrated by a working prototype rather than a user study?
- How can computational social science avoid drive-by analyses without slowing the pace that platform data allows?
- Do advances in HCI more often follow technology (Sketchpad, mouse) or theory (perceptual psychology), and does generative AI shift that balance?
- How do creation and critique interact in practice, and how can a single project be humble about both?
