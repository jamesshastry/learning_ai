---
type: Lecture Notes
title: "Design Process"
course: CS 347 HCI Foundations & Frontiers
university: Stanford
lecture_id: "05"
slide_url: https://stanfordhci.github.io/cs347-fall-2026/assets/slides/05-design-process.pdf
tags: [design-process, wicked-problems, participatory-design, design-patterns, dark-patterns, design-fixation, parallel-prototyping, demand-characteristics, generative-ui]
timestamp: 2026-10-07T00:00:00Z
---

# Design Process

**Course:** CS 347 HCI Foundations & Frontiers
**Slides:** [PDF](https://stanfordhci.github.io/cs347-fall-2026/assets/slides/05-design-process.pdf)
**Source:** Slides only (no recording published)
**Readings:** Dell et al., "'Yours is better!' Participant response bias in HCI" (CHI 2012); Harrington, Erete & Piper, "Deconstructing Community-Based Collaborative Design" (CSCW 2019)

## TL;DR
The slides argue that design is not a static activity: the process can be studied, supported, and improved. Design is hard because it targets wicked problems, whose requirements conflict or are unknown, so there is no global optimum. Iteration beats up-front planning for such problems. The lecture covers two ways to manage wickedness: participatory design (de-center the designer and bring stakeholders in at every phase, with serious caveats) and design patterns (reuse known solutions, from Alexander's urban planning to web, app, and generative UI patterns, including dark patterns). It closes with two process interventions that target the cognitive failures from the previous lecture: parallel prototyping against design fixation, and showing several designs against demand characteristics.

## Key Takeaways
- **Design is hard because the problems are wicked.** Following Rittel and Webber, wicked problems have contradictory or unknown requirements and no "correct" answer. Examples on the slides are widening sidewalks that creates more street traffic, students in CS 147 wanting more design and more technical depth but no more work, and Wikipedia trading newcomer welcome against spam and quality.
- **Iteration is design's answer to wickedness.** Zimmerman, Forlizzi and Evenson argue that waterfall and analytical engineering fail under conflicting goals. Design learns about the problem through iterative feedback ("Enlightened trial and error succeeds over the planning of the lone genius", Tom Kelley of IDEO).
- **Participatory design shifts power but is not a panacea.** It involves stakeholders in needfinding, problem definition, idea development, and evaluation. Harrington, Erete and Piper show that workshops are not neutral ground: status hierarchies persist, d.school-style creativity is unfamiliar to some communities, and blue-sky thinking can clash with a wish for pragmatic solutions.
- **Both ways of knowing stakeholders have problems.** Empathizing on your own can give false confidence (Bennett and Rosner, e.g., blindfold exercises), while bringing stakeholders onto the team raises the problems above. There is also no clear stopping criterion for adding stakeholder voices.
- **Design patterns help you avoid reinventing the wheel.** Alexander's patterns describe a recurring problem and the core of its solution, reusable "a million times over, without ever doing it the same way twice". The idea carries into web patterns, app design mining, and generative UI tools.
- **Pattern machines bring old risks back.** Designers using Figma AI's First Draft produced less diverse UIs than those building from scratch (Kobiella et al. 2026, design fixation), and generated sites inherit dark patterns (Krauss et al. 2025).
- **Process interventions can counter cognitive pitfalls.** Parallel prototyping (Dow et al. 2010) reduces fixation and improves results. Showing three designs instead of one (Tohidi et al. 2006) weakens demand characteristics. Dell et al. show that even who says "I made this" shifts responses.

## Detailed Notes

### Recap and Roadmap [slides 2–5]
- Last lecture's cognitive accounts: design fixation (needlessly focusing on a subset of the design space) and demand characteristics (influences that make a system look good in studies). They also help sharpen improvements: which gulf (execution or evaluation) to reduce, and what counts as related inspiration (analogical transfer).
- Today's agenda: wicked problems; participatory design; design patterns; strategies for fixation; strategies for demand characteristics.
- Framing slide: "Design is not a static process. It can be studied, supported, and improved."

### Why Design Is Hard: Wicked Problems [slides 6–11]
- Epigraph on the slide: "Math is easy. Design is hard." (Jeffrey Veen, former VP of Product Design at Adobe) [slide 6].
- Definition from Simon (1969): design is the transformation of existing conditions into preferred ones. The question posed is why finding preferred solutions that are actually better and creative is so hard.
- Rittel and Webber (1973): wicked problems have contradictory or unknown requirements, so there is no global optimum. Conflicting perspectives and goals mean no "correct" solution.
- Zimmerman, Forlizzi and Evenson (2007): design must solve wicked problems, so waterfall and analytical methods often fail. Traditional approaches ask how to combine known facts and principles a priori. Design praxis uses iteration to explore and learn, and learns about wicked problems through iterative feedback.
- The slides' practical response is two-step: ensure the right perspectives are represented on the team or in the literature (participatory design), and do not reinvent the wheel (design patterns).

### Participatory Design [slides 12–15]
- In traditional processes designers hold power and status. They choose which stakeholders to engage, how to prioritize needs, and which concepts advance. Synthesis is the designer's expertise, but it also cuts stakeholders out of direct or indirect control.
- Participatory design (Schuler and Namioka 1993; Muller and Kuhn 1993) de-centers the designer and involves stakeholders in all phases: needfinding, problem definition, developing and focusing ideas, and evaluation. Non-participatory processes involve stakeholders most deeply only at needfinding and evaluation.
- Examples on the slides: working with gig workers on platforms for online collective action (Salehi et al. 2015; Hsieh et al. 2025, Gig2Gether; Calacci et al. 2025, FairFare, a rideshare take-rate tool); health tracking apps with older adults (Davidson and Jensen 2013; So et al. 2024); AR co-location experiences with incarcerated young adults (Martinez and Squire 2024).

### Elicitation Studies [slides 16–17]
- Wobbrock, Morris and Wilson (2009), "User-defined gestures for surface computing". For a new design space (large multitouch tables, AR, mid-air interaction), tell people a command and ask them to gesture what they think should invoke it. Then look for agreement among the spontaneous gestures.
- Slide 17 shows the resulting gesture set, with alternatives per command: Select Single (tap, lasso), Select Group (hold and tap), and Move (drag, jump).

### Limits of Participatory Design [slides 18–24]
- **The workshop is not neutral ground** (Harrington, Erete and Piper 2019). Status hierarchies cannot be erased, nor trust established, by inviting people into a room (Otuu and Sahoo 2025). Design valorizes d.school-style creativity, which is not necessarily taught or comfortable for underserved communities ("The crayons, markers and stuff... it's like an elementary school activity" [slide 18]). Design foregrounds blue-sky utopianism when communities may want pragmatic solutions.
- **Stopping criteria.** When a team misses the mark, the standard critique is "you should have included group X". The question is where to stop adding voices, whether there is an ethical stopping point, and how to keep decisions effective.
- **Needfinding does not fix this** (Bennett and Rosner 2019). Empathize-style strategies, such as blindfolds, can create false confidence and incorrect conclusions. The slides frame the dilemma as Scylla (empathy alone is flawed, so bring stakeholders on) versus Charybdis (bringing them on has its own problems).
- **In the classroom** (Roldan et al. 2020). HCI courses tell students to work with people but lean on convenience samples (Hui et al. 2014). Students who try PD self-segregate, do not build relationships with stakeholders, and feel unsure who is in charge of a co-design session.
- The slides admit the structural issues (Western education, capitalist industrialized societies) are unsolved, but argue we can intervene in nearly any part of the process.

### Design Patterns [slides 25–32]
- Motivation: design has many degrees of freedom and many ways to fail. The aim is to keep room for new ideas without stepping off the ledge.
- Alexander (1977), from urban planning: each pattern states a recurring problem and the core of a solution. Examples: community of 7000, subculture boundary (SF Chinatown bounded by the banking area), identifiable neighborhood (under 500 people), neighborhood boundary, four-story limit, no more than 9% of land for parking, embellishing sacred sites, and balance across life-cycle stages.
- A pattern language is a set of patterns organized and connected to each other. A focal pattern (e.g., Accessible Green) links up to macro patterns (Identifiable neighborhood, Subculture boundary, Work community, Quiet backs) and down to micro patterns (Positive outdoor space, Tree places, Garden wall) [slide 29].
- Interaction design patterns (van Duyne, Landay and Hong 2007, *The Design of Sites*): distinctive HTML titles, quick-flow checkout, floating windows, news mosaics. Web pattern languages resemble a "design system" (e.g., Material Design), except design systems work at a lower level [slides 30–31].
- App design patterns (Liu et al. 2018): using the Rico dataset of Android interaction traces (Deka et al. 2017), query with a UI, abstract it to a semantic UI, and retrieve nearest-neighbor designs, e.g., login screens and map screens built by other apps [slide 32].

### Generative UI and Dark Patterns [slides 33–36]
- Generative UI tools (Figma Make, Claude Design) are framed as "design pattern machines".
- "Fixation strikes back": in a time-boxed pizza-customization task with designers (Kobiella et al. 2026), designers using Figma AI's First Draft took and refined AI drafts instead of building from scratch. Their UIs showed low diversity compared with the higher diversity of designers working without AI [slide 34].
- Dark patterns (Mathur et al. 2019, a crawl of 11K shopping sites): strategies that coerce, steer, or deceive users into decisions the creators want. Examples: forced enrollment, pressure tactics applied to every item, and graying out the option to decline.
- Krauss et al. (2025) found that generative UIs inherit these. ChatGPT-generated websites carried unsolicited deceptive designs, labeled on the slide as forced action, countdown timer, low stock, limited time, testimonial, bad default, visual prominence, and price comparison prevention [slide 36].

### Process Intervention: Fixation [slides 37–43]
- Recall design fixation (slide 38 shows last lecture's slide: adherence to a small set of concepts, unconscious and conscious).
- Bayles and Orland (2001), *Art & Fear*: a ceramics class split into a quantity group and a quality group. The quantity group learned from piles of work, while the quality group "had little more to show for their efforts than grandiose theories and a pile of dead clay" [slide 40]. The posed question is whether forcing multiple options combats fixation and improves designs.
- Dow et al. (2010), parallel prototyping: participants designed banner ads for *Ambidextrous* magazine, either serially (iterating one design) or in parallel (several at once, then converging). The slides show the parallel condition producing more divergent designs, and the paper title also reports "increased self-efficacy".
- Result on slide 43: parallel designs drew more clicks per million impressions, with a confidence interval of roughly 420-470 against roughly 375-420 for serial. The interval values are read off the chart.

### Process Intervention: Demand Characteristics [slides 44–47]
- Dell et al. (2012): response bias from signals about what the researcher hopes to see, which activates status differences. Framing a design as "that I made" made it 2.5x more preferred overall. With a foreign researcher plus a translator, it was 5x more preferred among low-status participants.
- Prior practice is to build one prototype and then show it. Tohidi et al. (2006) showed low-fidelity smart-thermostat redesigns to participants and measured ratings and the valence of verbal feedback. Control saw one design ("the best"), treatment saw three.
- Finding quoted on slide 47: with a single design, users gave significantly higher ratings and were more reluctant to criticize than when the same design appeared in a group of three. The slides explain this as weakening demand characteristics.

### Summary [slide 48]
- The design process is a set of structured activities for generating and developing ideas, well attuned to wicked problems. Participatory design decenters the designer's power, with opportunities and challenges. Patterns avoid reinventing the wheel. Process interventions such as parallel prototyping and comparing multiple designs address fixation and demand characteristics.

## Concepts Introduced
- [[Wicked Problem]] — a problem with contradictory or unknown requirements and no global optimum (Rittel and Webber 1973)
- [[Iterative Design]] — learning about a problem through repeated cycles of design and feedback rather than a priori planning
- [[Participatory Design]] — a process that de-centers the designer and involves stakeholders in every phase
- [[Needfinding]] — the phase of identifying stakeholder needs, where non-participatory processes involve stakeholders most
- [[Design Empathy]] — building empathy with a stakeholder group as a designer's route to knowing them, and its false-confidence risks
- [[Elicitation Study]] — asking people to propose input for a stated command, then looking for agreement (Wobbrock et al. 2009)
- [[Design Pattern]] — a named solution to a recurring design problem, reusable without repeating it identically
- [[Pattern Language]] — a connected, organized set of design patterns linking macro to micro patterns
- [[Dark Pattern]] — a design that coerces, steers, or deceives users into the creator's preferred decision
- [[Generative UI]] — tools that generate interfaces from prompts, acting as design pattern machines
- [[Design Fixation]] — limiting the design process to a small set of concepts
- [[Parallel Prototyping]] — developing several prototypes at once and comparing them, rather than iterating a single one
- [[Demand Characteristics]] — response bias from cues about what the researcher wants to see

## Connections to Other Lectures
- **Lecture 04 (Design Cognition):** this lecture turns fixation and demand characteristics into process interventions (parallel prototyping, multiple designs).
- **Lecture 06 (Design Tools):** tools that support exploring and comparing alternatives build on patterns and prototyping.
- **Lecture 08 (Collaboration) and Lecture 09 (Societal Computing):** the gig-worker examples and the CSCW equity critique of PD connect to collective action and societal impact.
- **Lecture 10 (Human-Centered AI):** generative UI inheriting dark patterns and reducing diversity ties to human-AI co-creation concerns.
- **Lecture 12 (Content Creation):** AI drafting tools raise the same fixation risk for creative work.
- **Lecture 15 (Methodology):** demand characteristics and response bias bear on study design.
- **Other courses:** cme295 (LLMs) and cs329z (agents) cover the models behind generative UI tools.

## Open Questions
- What are the ethical stopping criteria for adding stakeholder voices, and how do teams keep decisions effective as groups grow?
- Can a workshop ever become neutral ground, or must PD move outside the workshop (for example, to separate activities, as Otuu and Sahoo ask)?
- How can generative UI tools offer diverse drafts, or several drafts at once, so they support parallel design instead of anchoring designers on one?
- Who audits and corrects dark patterns when generated UIs reproduce them without warning?
- Which parts of the process (needfinding, evaluation, ideation) are most worth handing to participants, and which to the designer's synthesis?
