---
type: Lecture Notes
title: "Collaboration"
course: CS 347 HCI Foundations & Frontiers
university: Stanford
lecture_id: "08"
slide_url: https://stanfordhci.github.io/cs347-fall-2026/assets/slides/08-collaboration.pdf
tags: [cscw, collaboration, remote-work, distance-matters, socio-technical-gap, team-performance, crowdsourcing, human-ai-teams]
timestamp: 2026-10-19T00:00:00Z
---

# Collaboration

**Course:** CS 347 HCI Foundations & Frontiers
**Slides:** [PDF](https://stanfordhci.github.io/cs347-fall-2026/assets/slides/08-collaboration.pdf)
**Source:** Slides only (no recording published)
**Readings:** Olson & Olson, Distance Matters (Human-Computer Interaction, 2000)

## TL;DR
The lecture asks why collaboration tools are so hard to get right and why distance still hurts teams. It starts with CSCW and Johansen's time-space matrix, then covers Olson & Olson's "distance matters" argument (common ground and coupling) and recent evidence that it still holds in the Zoom/Slack era. Ackerman's socio-technical gap explains why: we know what social interaction needs but not how to build it. The second half looks at modern frontiers (what predicts team performance, team formation, dynamically adapting team structure with the DreamTeam system, AI-augmented teams). It closes with crowdsourcing as a way to go "beyond being there": give up tight teamwork for highly structured micro-contributions at massive scale.

## Key Takeaways
- **Match the design to the time-space quadrant.** Johansen's matrix crosses same/different time with same/different place. The needs differ by cell: shared ownership and backchannels (same time, same place), permissions and inbox-overload tools (different time, same place), awareness indicators and presentation controls (same time, different place), and filters and self-presentation management (different time, different place) [slide 7].
- **Distance matters because of common ground and coupling.** Olson & Olson name the failures of remote work: people lack knowledge they share and know they share (common ground), and the work's interdependencies are complex (coupling). Co-located software teams outperformed the company average by 2x [slides 10-11].
- **The effect persists despite better tools.** A national lab during COVID collaborated fluidly within teams but broke down across teams. Across 20M papers and 4M patents, remote teams produced fewer breakthroughs. At a Fortune 500 firm, sitting near teammates brought 18% more code feedback [slide 14].
- **The socio-technical gap explains why these tools stay hard.** Ackerman: the divide between what we know we must support socially and what we can support technically. Awareness, conversational nuance, and personal-space cues in VR are all instances [slides 16-21].
- **Process beats individual skill in group performance.** Groups show a stable collective-intelligence factor. It is predicted by how members collaborate (matching members to tasks, nothing falling through cracks) and by average social sensitivity more than by individual skill [slide 27].
- **No universal team structure exists, so adapt it.** Flat vs. hierarchical, encouraging vs. critical: all contingent on people and task. DreamTeam uses continuous feedback plus a bandit search to find a team's better strategies [slides 30-35].
- **Crowdsourcing trades coordination for scale.** It gives up high common ground and coupling in favor of structured micro-tasks ("fix this typo," "label this image"), and workflows like map-reduce recover complex outputs. LLM chains are the analogous modern pattern [slides 38-40].

## Detailed Notes

### CSCW and the Johansen matrix [slides 5-7]
- CSCW (computer-supported cooperative work): computer-supported means technology mediates the conversation; cooperative means teams or groups coordinating; work means tasks as opposed to play or socializing [slide 5].
- Johansen's time-space matrix [Johansen 1988] is a 2x2 of Time (same/different) by Space (same/different). Its implication: the design looks very different depending on the quadrant [slide 6].
- Design considerations by quadrant [slide 7]: same time/same place needs managing shared simultaneous ownership and backchannels; different time/same place needs visibility and permissions controls; same time/different place needs awareness indicators and presentation controls; different time/different place needs tools for inbox overload plus filters and tools for managing self-presentation. Slogan: "Match your design to the quadrant."

### Distance Matters [slides 9-12]
- Kraut et al. 1988 studied communication among collaborating researchers at Bell Labs. Collaboration fell off very significantly as people got further apart, even between the same corridor and the same floor [slide 9].
- Olson & Olson 2000 opens with an Arthur Mee 1898 epigraph predicting that once sight joins sound over the telephone, "distance will lose its enchantment by being abolished altogether." The slide counters that co-located software engineering teams outperformed the company average by 2x [slide 10].
- The paper is framed as the "face that launched a thousand ships" in CSCW, analogous to "The Computer for the 21st Century" in interaction, and is cited as motivation for nearly every study of remote collaboration. Its identified failures are lack of **common ground** (knowledge people have in common and know they have in common) and **coupling** (how complex the work interdependencies are) [slide 11].
- The lecture poses the "surely not even today?" objection (Zoom, GitHub, Slack, Asana) and shows a 2021 New York Times piece questioning whether chance office meetings boost innovation [slides 12-13].

### Evidence that distance still matters [slide 14]
- National lab, remote during COVID: tools let groups collaborate fluidly within teams but broke collaboration across teams [Hu et al. 2022].
- 20 million papers and 4 million patents: remote teams were less likely to produce breakthroughs, and remote members more often did execution than conception [Lin et al. 2023].
- Fortune 500 engineers: sitting near teammates brought 18% more code feedback, mostly to juniors, while seniors wrote less code [Emanuel et al. 2026].
- The reference list also includes revisits of the question (Wolf 2008, Bjorn 2014, Jolak 2018, Yang 2022, Brucks & Levav 2022) though the slides give no results for them.

### The socio-technical gap [slides 15-21]
- Ackerman 2000: "The social-technical gap is the divide between what we know we must support socially and what we can support technically." Intuition: we know how to throw parties in person but not how to provide those mechanisms online [slide 16].
- **Collaboration tools:** social science says effective collaboration requires awareness of what teammates are up to [Mathieu et al. 2000]. Attempts: live feeds (Dourish & Bly's Portholes, 1992) and activity indicators (Biehl et al. 2007, Roseman & Greenberg 1996, Dabbish et al. 2012). The gap is between the awareness we need and what we know how to build [slides 17-18].
- **Social media:** social activity is nuanced and people handle details with remarkable fluidity (Ackerman; Garfinkel 1967; Heritage 1984; Suchman 1987). After decades of design progress, what specific design better enables effective interpersonal interaction? [slide 19]
- **Virtual reality:** Hall 1966 proxemics says interpersonal distance carries meaning: intimate under 1.5 ft, personal 1.5-4 ft, social 4-12 ft, public 12-25 ft. A VR video example poses the question of how to smoothly trigger personal-space cues in VR [slides 20-21].

### Modern frontiers: a timeline of CSCW group research [slides 22-26]
- The lecture extends the Harris et al. 2019 timeline of CSCW scholarship on group formation (additions in blue), starting from the foundation of CSCW in 1984.
- Phases shown: (1) groups interacting with technologies (Kraut, Johansen, Ellis 1991, Orlikowski 1992, Grudin 1994, Nunamaker 1991, Hollan & Stornetta 1992, Malone & Crowston 1994); (2) enabling online groups and communities (Ackerman, Erickson & Kellogg's social translucence, Kraut's Internet paradox, Olson & Olson 2000); (3) enabling crowds (about 2011-2015); (4) the renaissance of small groups (about 2015-2018); (5) **remote by default** (Hu 2022, Yang 2022, Lin 2023, Brucks & Levav 2022); (6) **AI-augmented teams** (Tessler 2024, Vaccaro 2024, Claggett 2025, Cheng 2025, Dell'Acqua 2026, Gomez-Zara 2026, Zhunis 2026, Houtti 2026).

### What predicts team performance, and open questions [slides 27-29]
- Woolley et al. 2010 and Riedl et al. 2021: across tasks from brainstorming to coordination, groups show a stable collective intelligence factor. Members' individual skill matters, but less than process: matching members to tasks and ensuring nothing falls through cracks. Average social sensitivity predicts it, and since women on average score higher on social sensitivity, a higher share of women in the group predicted success [slide 27].
- Cao et al. 2021, "This lecture could have been an email": Microsoft researchers studied employees' multitasking in remote meetings. About 30% of meetings involve email multitasking; the odds rise 2x for meetings of 10+ people and 3x for roughly 1-hour meetings. Multitasking is not always disengagement: it is often communicating with colleagues or finishing other work ("It needs to happen or you can't get all your work done") [slide 28].
- Open questions [slide 29]: can we bring the right people together? People say they want experts and sociable teammates but tend to choose prior social connections [Gomez-Zara et al. 2019]. Can we flag meltdowns early? As little as 70 seconds of text chat lets an algorithm flag teams that may later want to break up [Cao et al. 2020; Zhang et al. 2018]. Can we aid effective organization strategies?

### DreamTeam: adapting team structure [slides 30-35]
- Zhou, Valentine & Bernstein 2018 start from the question of the best way to organize: flat vs. hierarchical, encouraging vs. critical, enforced equal turn-taking. Organizational behavior research shows no universal answers; they are contingent on people and task [slide 30].
- Idea: continuously give feedback on how the team is doing and have a system help the team find better strategies.
- The demo runs in Slack. A goal-robot posts instructions and takes submissions each round; at round end the team's outcome is fed back to the DreamTeam system, and a dreamteam-robot tells the team what to change next round (example shown: "Be super cheery! Make sure to write encouraging comments to all your teammates, despite any losses!") [slides 31-33].
- This is a temporally constrained multi-armed bandit over team structures across rounds. The resulting teams outperform managers, collective decision making, and traditional multi-armed bandit searches [slide 35].

### Coordination at scale: crowdsourcing [slides 36-38]
- Framing: if we can't coordinate in small groups, highly structure activities and open them to massive scale. Examples pictured: CAPTCHA image tasks, Wikipedia, Linux [slide 36].
- If people won't volunteer, make it fun or incentivize them: the ESP Game (von Ahn & Dabbish 2004, image labeling as a game), Foldit (Cooper et al. 2010, protein structure prediction with a multiplayer online game), and Kaggle competitions [slide 37].
- Crowdsourcing as "beyond being there": it gives up high common ground and coupling (per Olson) for structured activities at scale. "Write a complete encyclopedia article" becomes "Fix this typo"; "Create a complete operating system" becomes "Try to fix this issue/bug"; "Train a machine learning algorithm" becomes "Label this image." It loses in-person coordination and gains scale [slide 38].

### Crowdsourcing workflows, LLM chains, and crowd-powered apps [slides 39-42]
- CrowdForge (Kittur et al. 2011) crowdsources complex, interdependent outcomes as a map-reduce process: to write a Wikipedia-style page, partition into topics (outline), map to find facts, reduce into a paragraph [slide 39].
- The lecture maps crowd workflows onto LLM chains [Kittur 2011; Wu et al. 2022 AI Chains; Grunde-McLaughlin et al. 2025]: partition corresponds to split, map to ideate, reduce to compose. Quote: "Chains address LLM errors analogously to the way crowdsourcing workflows address human error." [slide 40]
- Crowd-powered applications: VizWiz (Bigham et al. 2010, near-real-time answers to visual questions) and Soylent (Bernstein et al. 2010, a word processor with a crowd inside) [slide 41].
- Closing provocation from Kittur et al. 2013, The future of crowd work: "What would it take for us to be proud of our children growing up to work in these environments?" [slide 42]. The reference list also cites Gray & Suri's Ghost Work.

## Concepts Introduced
- [[CSCW]] — computer-supported cooperative work: technology-mediated cooperation among groups on tasks.
- [[Johansen Time-Space Matrix]] — 2x2 of same/different time by place, each cell with distinct design needs.
- [[Common Ground]] — knowledge people share and know they share; scarce in remote work.
- [[Task Coupling]] — how complex the interdependencies in the work are; high coupling makes distance costly.
- [[Distance Matters]] — Olson & Olson's thesis that remote collaboration remains worse than co-located.
- [[Socio-Technical Gap]] — divide between what we must support socially and what we can build.
- [[Workspace Awareness]] — knowing what teammates are doing, supported by feeds and activity indicators.
- [[Proxemics]] — Hall's interpersonal distance zones, a cue VR struggles to reproduce.
- [[Collective Intelligence Factor]] — stable group-level performance factor driven by process and social sensitivity.
- [[Team Structure Adaptation]] — DreamTeam-style continuous feedback that searches for better team strategies.
- [[Multi-Armed Bandit]] — explore/exploit search, here constrained over time to pick team structures.
- [[Crowdsourcing]] — structured micro-contributions from many people, trading coordination for scale.
- [[Crowdsourcing Workflow]] — partition/map/reduce decomposition of complex work into crowd tasks.
- [[Prompt Chaining]] — LLM chains that split, ideate, and compose, mirroring crowd workflows.
- [[Beyond Being There]] — design goal of going beyond replicating in-person interaction.

## Connections to Other Lectures
- **Lecture 07 (Social Media):** the lecture opens by recapping "Beyond Being There," Grudin's Paradox, and social capital; crowdsourcing is presented as the collaboration-side version of that stance.
- **Lecture 01 (Ubiquitous and Tangible Computing):** the Olson & Olson paper is compared to "The Computer for the 21st Century" as an agenda-setting paper.
- **Lecture 05 (Design Process):** Task Coupling and awareness are design considerations that feed into choosing what to prototype for a given quadrant.
- **Lecture 10 (Human-Centered AI):** AI-augmented teams (Vaccaro, Dell'Acqua, Tessler, Cheng, Zhunis) are an extension of this lecture's frontiers.
- **Lecture 09 (Societal Computing):** crowd work labor conditions (Gray & Suri, Kittur 2013) tie into societal questions.
- **Lecture 11 (Programming and Toolkits):** groupware toolkits (GroupKit) and GitHub transparency (Dabbish 2012) are cited here.
- **Other courses:** cs329z and llm-agents-f24 (agent teams and multi-agent coordination echo common ground and coupling), cme295 (LLM chains as the modern crowd workflow).

## Open Questions
- Will distance ever stop mattering, or will the socio-technical gap always remain?
- How can VR and video tools trigger interpersonal-distance and awareness cues smoothly?
- Can systems pick the right people for a task when people prefer prior social connections?
- Can early meltdown detection (70 seconds of chat) be used without harming team trust?
- Which parts of crowd workflow design transfer to LLM chains, and where do LLM errors differ from human errors?
- Is crowd work something we would be proud for our children to do?
