---
type: Lecture Notes
title: "Ubiquitous and Tangible Computing"
course: CS 347 HCI Foundations & Frontiers
university: Stanford
lecture_id: "01"
slide_url: https://stanfordhci.github.io/cs347-fall-2026/assets/slides/01-ubicomp.pdf
tags: [hci, ubiquitous-computing, tangible-computing, context-awareness, embodiment, calm-technology, sensing, privacy, course-overview]
timestamp: 2026-09-23T00:00:00Z
---

# Ubiquitous and Tangible Computing

**Course:** CS 347 HCI Foundations & Frontiers
**Slides:** [PDF](https://stanfordhci.github.io/cs347-fall-2026/assets/slides/01-ubicomp.pdf)
**Source:** Slides only (no recording published)
**Readings:** None assigned for this session. The slides assign two papers for the next class: Weiser's "The Computer for the 21st Century" (1991) and Ishii and Ullmer's "Tangible Bits: Towards Seamless Interfaces between People, Bits and Atoms" (CHI '97).

## TL;DR
The opening lecture does two jobs. It sells HCI as a field whose past inventions (the GUI, mouse, recommenders, swipe keyboards, fitness tracking, privacy labels, screen readers, neural wristbands) all began as research prototypes, and it frames the course as "foundations and frontiers": learn the major theories, then critique and extend them. It then starts Unit 1 with ubiquitous computing (Weiser's vision of computers that vanish into the background, with Bret Victor's embodiment-based critique of "Pictures Under Glass") and tangible computing (physical, directly manipulable interfaces to data). It ends by asking why these visions are only partly realized thirty-five years later, and what Weiser's 1991 future got wrong.

## Key Takeaways
- **HCI research becomes everyday technology, often decades later.** Slides 10-18 pair a research prototype with the product it became: Alto and macOS, Engelbart's mouse, GroupLens and Netflix-style recommenders, stylus shorthand and swipe keyboards, sensor-based auto-rotate, UbiFit Garden and fitness trackers, Privacy Nutrition Labels and Apple/Google privacy labels, Screen Recognition on iOS, and the Neural Band.
- **The course aims to produce critics and inventors, not only designers.** The stated goal is to "articulate, critique, and generate entirely new ideas" about the relationship between people and technology, which is why the course mixes foundational theory with current frontier papers.
- **Ubiquitous computing means computers that vanish.** Weiser's vision is that computers fade into the background instead of focusing attention on one box. That requires systems that are reactive, context-aware, ambient and embedded in everyday activity.
- **Embodiment is the argument against Pictures Under Glass.** Victor calls the glossy-glass vision of the future a "timid increment" on a status quo that is "rather terrible". The reason, citing Hutchins, Dourish and Klemmer et al., is that cognition is embodied: we learn through interaction, use our environments to think, and communicate intent with far more than fingertips.
- **Tangible computing is the "pure" form of ubicomp.** It offers directly manipulable physical interfaces to data and computation, so no computer is visible at all (Urp, inFORM).
- **Weiser's three device scales map onto today's hardware only loosely.** Tabs resemble smartwatches, pads resemble tablets, and boards are being rebuilt as sensing walls. Elsewhere "ubiquitous" looks like piles of screens and discarded phones, while truly calm technology stays rare.
- **Visions are historically situated.** Bell and Dourish argue ubicomp is driven by a shared vision of the future, one imagined in 1991. The course question is what it should be from today's perspective.

## Detailed Notes

### Why HCI history matters: from vision to product [slides 2-18]
- The lecture opens with Vannevar Bush's "As We May Think" (1945, The Atlantic, condensed in Life that year). Slides show the Memex desk and the Life illustration of a scientist wearing a head-mounted camera with a small sighting square in the eyeglass [slides 2-4]. Each is followed by a modern echo: Ray-Ban smart glasses, Apple's headset, and an AR game with creatures overlaid on a park [slides 5-7].
- Bush's line "Wholly new forms of encyclopedias will appear, ready-made with a mesh of associative trails running through them" is followed by the Wikipedia logo [slides 8-9].
- A run of paired slides shows prototype versus product [slides 10-18]:
  - Xerox Alto (PARC, 1973) versus a modern macOS desktop.
  - Engelbart's first mouse (1963-64) and Card, English and Burr (1978), who compared the mouse, rate-controlled isometric joystick, step keys and text keys for text selection on a CRT, versus the modern mouse.
  - Resnick et al. (1994), GroupLens, collaborative filtering of netnews, versus modern recommender systems (a "because you watched..." row).
  - Zhai and Kristensson (2003), shorthand writing on a stylus keyboard, versus swipe keyboards on iOS and Android.
  - Hinckley et al. (2000), sensing techniques for mobile interaction (portrait/landscape switching on a Casio handheld), versus auto-rotating phone media.
  - Consolvo et al. (2008), the UbiFit Garden field trial of activity sensing (a garden on the phone's home screen that grows with activity), versus Apple Watch activity rings.
  - Kelley et al. (2010), Privacy Nutrition Labels (a grid of data types by use), versus Apple and Google privacy labels ("Data Linked to You" and so on).
  - Zhang et al. (2021), AI-powered screen reader accessibility, with detected elements grouped and ordered, versus iOS Screen Recognition.
  - Kaifosh et al. (2025), a generic non-invasive neuromotor interface (an sEMG wristband for gestures, cursor control and handwriting), versus the Meta Neural Band, "same team productized".
- Slide 19 ("What's next? And why?") collages frontier projects: animated characters, a magazine-cover layout tool with a "Show Importance" toggle, a robot-interaction authoring and verification tool, and small tabletop swarm robots. The slide's references list Bylinskii et al. (2017), Porfirio et al. (2018) and Le Goc et al. (2016), which plausibly correspond to the layout, robot-authoring and swarm panels; the slide itself carries no captions.
- Slide 20 shows a ChatGPT-generated "NeuroVerse" paragraph of technobabble about VR, blockchain and AI, with the prompt on the slide, and asks "Why is this a bad idea?". The point is critique: a pitch that stacks buzzwords has no specific person, need or interaction.

### What this class is [slides 21-25]
- The class is about envisioning and understanding the future of interaction between people, society and technology. It teaches foundational theories and modern frontiers.
- "This is not like other HCI classes." The goal is not only to design an alignment between people and technology. Students should articulate, critique and generate entirely new ideas about that relationship.
- Foundations and frontiers: learn the major theories and concepts that underpin HCI, then critique, apply and extend them.

### Unit 1 framing and the "model of a person" [slides 26-29]
- Unit 1, Ubiquitous computing, covers three topics: ubiquitous and tangible computing, input and output, and activity, health and behavior.
- O'Sullivan and Igoe (2004) draw the mobile phone's model of a person as a single large fingertip, one eye and two ears, with little else. This is the recurring picture of what a phone assumes about its user.
- "The future of interaction?" shows a Microsoft concept video in which flat, glowing slabs of glass show breakfast menus, agendas and weather [slide 29].

### Bret Victor and embodiment [slides 30-32]
- The slides quote Victor (2011): "...this vision, from an interaction perspective, is not visionary. It's a timid increment from the status quo, and the status quo, from an interaction perspective, is actually rather terrible." [slide 30]
- His alternative contrast is hands that hold, squeeze, peel and feel a ball, a tool and a leaf, set against "Pictures Under Glass" (fingers sliding over flat screens) [slide 31].
- Why it is so terrible [slide 32, citing Hutchins 1995, Dourish 2004, Klemmer, Hartmann and Takayama 2006]: cognition leverages embodiment. We learn through interaction with the world, we use surrounding environments to make ourselves smarter, and we communicate intent through mechanisms far broader than fingertips. The slide's examples are musicians, dancers, construction workers and a professor on stage trying to get attention.

### Weiser's ubiquitous computing [slides 33-40]
- "The Computer for the 21st Century" (Weiser, 1991) is the next reading. The epigraph is "The most profound technologies are those that disappear. They weave themselves into the fabric of everyday life until they are indistinguishable from it." [slide 34]
- Definition [slide 35]: a vision in which computers "vanish into the background" instead of focusing attention on a single box. It requires interactive systems that are reactive, context-aware, ambient and embedded in everyday activities.
- Activity recognition [slide 36, Laput et al. 2015, cited as EM-Sense]: detect ambient electromagnetic signals transmitted through the body, using a commodity smartwatch, to recognize which electrical or electromechanical object someone is touching. The demo is at a bathroom sink.
- Context-aware computing [slide 37]: collect information about the user's environment and use it to customize the computing experience. Types of context include location, social surroundings and activity. The slide cites Dey and Abowd, "Towards a Better Understanding of Context and Context-Awareness".
- Slide 38 points to Ivan Poupyrev's Archetype AI video: an isometric home plan with sensor traces, a timeline label ("Evening chores and relaxation") and an action ("Living room lights: Off").
- Programmable objects [slide 39, Jin et al. 2019]: photochromic inks change color when exposed to a specific wavelength of light. The demo is a sneaker re-colored with light, with timings of 45 minutes for one side and 90 for both.
- Privacy [slide 40, Chen et al. 2020]: wearable microphone jamming. Ultrasonic speakers are read as white noise by microphones. Putting them in a bracelet means the speakers move with the wearer, giving better coverage (demoed against a smart speaker).

### Is ubicomp ubiquitous yet? [slides 41-47]
- Two "Ubiquitous?" slides show a row of glowing monitors and a heap of discarded phones, prompting the question of whether a world of many screens is what Weiser meant [slides 41-42].
- Ubicomp is backgrounded [slide 43]: Weiser's example of a "calm" technology is Live Wire (Jeremijenko, 1995), a wire on a stepper motor that twitches to reflect network traffic, readable at the edge of attention.
- Weiser envisioned devices at three scales: tabs, pads and boards [slide 44].
  - Tabs [slide 45] are the most similar to today's smartwatches. The example is Significant Otter (Liu et al. 2021), which shares biosignals with romantic partners.
  - Pads [slide 46] are most similar to tablets. The examples are ILoveSketch (Bae, Balakrishnan and Singh 2008) and pen-plus-touch (Hinckley et al. 2010).
  - Boards [slide 47] are shown through Wall++ (Zhang et al. 2018, Disney Research): a grid of conductive diamonds, like a phone screen, with columns sensed and rows scanned to identify the touch location.

### Tangible computing [slides 48-52]
- Definition [slide 49]: directly manipulable physical interfaces to data and computation. It is the "pure" form of ubicomp, because no computer is visible.
- The paired reading is Ishii and Ullmer's "Tangible Bits" (MIT Media Lab Tangible Media Group, CHI '97), organized around bridging "bits and atoms".
- Urp (Underkoffler and Ishii, CHI '99), a luminous-tangible workbench for urban planning. Physical building models sit on a table, and the system projects shadows and street graphics around them [slides 50-51].
- inFORM (Follmer, Leithinger, Olwal, Hogge and Ishii, UIST '13): a field of actuated pins forms dynamic physical affordances and constraints through shape and object actuation, here moving a ball [slide 52].

### Yesterday's tomorrows and the road ahead [slides 53-55]
- Questions the slides pose: why do, and why don't, we have elements of the ubiquitous and tangible visions thirty-five years later? Which challenges are resilient or rest on mistaken assumptions, and which could we actually tackle?
- Bell and Dourish (2007), "Yesterday's tomorrows": ubicomp is driven not by a technological goal but by a shared vision of the future as imagined in 1991. What should it be from today's perspective?
- Roadmap by week: Ubicomp (weeks 1-2), Design (3-4), Social Computing (4-5), Software and Tools (6), a UIST week (7), Cognition (8-9), Global Citizenship (10).

### Course mechanics (brief) [slides 56-79]
The remaining slides cover logistics. Two papers are read per class day, with written commentaries, class-wide meta-commentary, closed-laptop small-group tutorials, and quizzes. These are omitted here.

## Concepts Introduced
- [[Ubiquitous Computing]] — Weiser's vision of computers that vanish into the background of everyday life
- [[Context-Aware Computing]] — using sensed location, social surroundings and activity to customize the experience
- [[Calm Technology]] — information at the periphery of attention, as in Live Wire
- [[Tabs, Pads, and Boards]] — Weiser's three device scales, matched to watches, tablets and wall displays
- [[Pictures Under Glass]] — Victor's critique of flat touchscreen interaction as a vision of the future
- [[Embodied Cognition]] — thinking and communicating through the body and the environment
- [[Tangible Computing]] — physical objects as direct interfaces to data and computation
- [[Bits and Atoms]] — Ishii and Ullmer's framing of bridging digital information and physical form
- [[Shape-Changing Interface]] — actuated physical surfaces such as inFORM
- [[Activity Recognition]] — inferring what a person is doing from sensor signals
- [[Programmable Objects]] — everyday objects whose appearance is changed on demand, such as photochromic ink
- [[Privacy Nutrition Label]] — a standardized grid summarizing data practices, the ancestor of app privacy labels
- [[Recommender Systems]] — collaborative filtering from GroupLens to modern feeds
- [[Neuromotor Interface]] — sEMG wristbands that decode gestures and handwriting
- [[Ubicomp's Dominant Vision]] — Bell and Dourish's point that the field is steered by a 1991 imagined future

## Connections to Other Lectures
- **Lecture 02 (Input and Interaction)** continues Unit 1 with how people provide input and receive output, building on the mouse, keyboard and sensing examples seen here.
- **Lecture 03 (Activity Sensing)** expands on UbiFit Garden, EM-Sense and other sensing for health and behavior.
- **Lecture 09 (Societal Computing)** picks up the privacy thread (privacy labels, wearable jamming).
- **Lecture 10 (Human-Centered AI)** is the natural place to revisit the "NeuroVerse" critique of buzzword-driven AI ideas.
- **Lecture 14 (Cognitive Models)** deepens the embodiment and distributed-cognition ideas used in Victor's argument.
- Other courses in the repo: cs329z and llm-agents-f24 deal with agents that act in the world, a modern form of context-aware, ambient computing.

## Open Questions
- Which parts of Weiser's three-scale picture actually arrived, and which arrived in a form (always-on phones, attention-hungry apps) that contradicts "calm"?
- If cognition is embodied, which everyday tasks gain most from tangible interfaces, and why have tangible systems like Urp and inFORM not reached mass use?
- How do we weigh the benefits of context-aware sensing against the privacy cost of instrumented environments, given slides pairing sensing demos with microphone jamming?
- What would a 2026 version of ubicomp's "dominant vision" look like, and who gets to imagine it?
