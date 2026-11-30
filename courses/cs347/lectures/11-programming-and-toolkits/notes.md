---
type: Lecture Notes
title: "Programming and Toolkits"
course: CS 347 HCI Foundations & Frontiers
university: Stanford
lecture_id: "11"
slide_url: https://stanfordhci.github.io/cs347-fall-2026/assets/slides/11-programming.pdf
tags: [programming, toolkits, threshold-ceiling, problem-representation, domain-specific-languages, programming-by-demonstration, ai-chains, vibe-coding, learning-programming, end-user-programming]
timestamp: 2026-10-28T00:00:00Z
---

# Programming and Toolkits

**Course:** CS 347 HCI Foundations & Frontiers
**Slides:** [PDF](https://stanfordhci.github.io/cs347-fall-2026/assets/slides/11-programming.pdf)
**Source:** Slides only (no recording published)
**Readings:** Wu, Terry & Cai, "AI Chains" (CHI 2022); Huang et al., "Professional Software Developers Don't Vibe, They Control" (arXiv 2025)

## TL;DR
The lecture treats programming as a microcosm of HCI. Writing software is hard, and making it easier could let millions customize their tools. Its organizing idea is that good programming tools work by changing the problem representation, which shrinks the gulfs of execution and evaluation. To judge a tool, it uses Myers, Hudson and Pausch's threshold/ceiling framing: is the tool making the floor lower for non-experts, or the ceiling higher for experts? It applies that lens to DSLs, debuggers, notebooks, statistics tools, programming by demonstration, and programmable brushes. It then asks how LLMs change the picture. AI Chains give structure and control, professional developers steer agents with ordinary engineering discipline, AI gains accrue mostly to experienced programmers, and speed gains come with later complexity. The last section covers learning to program, from Logo and Scratch to Online Python Tutor, then a randomized trial showing that how you use AI decides whether you learn.

## Key Takeaways
- **Programming is hard in human ways.** Developers struggle to recover other people's implicit knowledge from code, rarely hold all the information they need and so turn to the web, and hit barriers ranging from conceptual ("how is this even possible to code?") to pragmatic ("how do I express this?") [slide 6].
- **Representation is the lever.** Quoting Norman 1994, the power of cognition comes from abstraction and representation. The number-scrabble demo shows it. The game is hard as a number-picking task and easy once re-encoded as tic-tac-toe on a magic square [slides 10-14].
- **Successful DSLs reshape the cognitive representation of a task.** SQL, d3/Vega-Lite, and PyTorch/Keras/TensorFlow, along with Map-Reduce and the "marks encode data types" grammar of graphics, make hard tasks tractable by giving the user the right primitives [slides 15-17].
- **Threshold and ceiling are separate goals, often in tension.** Threshold is difficulty for non-experts and ceiling is expressivity for experts. Tool builders should say which one they are moving, and ask what the tool actually does rather than whether it feels helpful [slides 19-21].
- **You can lower the threshold without lowering the ceiling, but often you pay.** Regexes vs. context-free grammars, no-code web builders, and Python's memory management trade expressivity for ease. Python also shows that a lower floor need not mean a low ceiling. Raising the ceiling means exposing untapped expressivity, "new paint colors in the palette", not adding knobs [slides 23, 32].
- **Professionals control AI; novices risk learning less.** Experienced developers steer agents with plans, small steps, testing and review. Experience also predicts who benefits. In the Shen & Tamkin trial, the AI group scored 50% vs. 67% on a no-AI quiz, and usage pattern separated learners from non-learners [slides 37-48].
- **AI speed can be borrowed against future complexity.** Cursor adopters saw a large but short-lived jump in velocity and a lasting rise in static-analysis warnings and code complexity, which then drove a later slowdown [slide 39].

## Detailed Notes

### Why programming is an HCI problem [slides 5-7]
The lecture frames software engineering as a highly complex task and a microcosm of HCI challenges. If it were more accessible, millions could customize applications and write programs ("A Small Matter of Programming"). Empirical work on developers shows why it is not accessible now: they struggle to recover others' implicit knowledge by inspecting code (LaToza, Venolia & DeLine 2006; Ko, DeLine & Venolia 2007; Ko et al. 2006). They also seldom hold everything needed for a task and turn to the web for just-in-time learning, clarification, and reminders (Brandt et al. 2009). Ko, Myers & Aung (2004) place the barriers on a range from conceptual to pragmatic. The slides cite Litt et al. 2025 (Ink & Switch) on malleable software: "AI code generation alone does not address all the barriers to malleability." They propose instead a gentle slope from using tools to changing them, tools rather than apps, and communities building shared solutions.

### Programming as problem representation [slides 8-14]
Cognitive amplification: by understanding human cognition we can build technology that makes us smarter. Automation helps, but the power ultimately comes from representation. The slides quote Norman 1994 (from Rheingold's *Tools for Thought* context): "The powers of cognition come from abstraction and representation: the ability to represent perceptions, experiences, and thoughts in some medium other than that in which they have occurred, abstracted away from irrelevant details" [slide 10].

Number scrabble (Simon 1969): players alternate picking numbers from 1-9 without replacement, and win by holding any three that sum to 15. Given a move sequence (A takes 4, B 9, A 2, B 8, A 5), the class is asked for B's best move. It is slow as arithmetic. Re-encoding the numbers on a 3x3 magic square (4 9 2 / 3 5 7 / 8 1 6) turns it into tic-tac-toe, where the right move is visible at a glance [slides 11-14]. The point is that the same problem can be easy or hard depending on how it is represented.

### Representations in practice: DSLs, Map-Reduce, visualization grammars [slides 15-17]
- **DSLs** are languages tailored to one domain (SQL for databases, d3/Vega-Lite for visualization, PyTorch/Keras/TensorFlow for ML). Successful ones reshape the task's cognitive representation, which reduces the gulfs of execution and evaluation.
- **Map-Reduce** (Dean & Ghemawat 2008) answers "how do I count 'HCI' across the web when the data doesn't fit on my machine?" A Map phase runs a simple function on each page in parallel, and a Reduce phase aggregates the outputs, here by summing.
- **Visualization** (Bertin 1983; Mackinlay 1986; Satyanarayan 2016) is hard if you "paint pixels" and manageable once you adopt the representation that visualizations are encodings of data types into marks. The Vega-Lite snippet on the slide maps fertility to x, life expectancy to y, population to size, and cluster to color.

### Threshold and ceiling [slides 18-21]
The framing question is "what is your programming intervention actually doing?" It also asks whether some programming languages are "better", how we would know, and whether Claude Code is helping and with what [slide 19]. Myers, Hudson & Pausch (TOCHI 2000) plot tools on two axes. Threshold is the difficulty of non-expert use and ceiling is expressivity, the sophistication of what can be created. The slide places Figma lowest on both, HTML/CSS slightly higher, Node/Python/MySQL higher on both, and C++ highest. The question to ask is whether you are trying to lower the threshold or raise the ceiling [slide 20].

Tradeoffs [slide 21]: the two are often in tension. The command line and Photoshop have a high ceiling but a high threshold because of up-front learning. A tool's position depends on the user's background, so a simple digital brush can yield striking art for a skilled artist and "bad graffiti" for the lecturer. Some tools let you "pop out" to code or advanced tools, and the example is that Microsoft Word has a low threshold but supports complex layout if you know how.

### Lowering the threshold [slides 22-30]
The goal is to reduce the effort and cognitive complexity of creating software artifacts. One route is to give up some ceiling for smaller semantic distances in the gulfs of execution or evaluation. Examples are regular expressions (simpler than context-free grammars, less expressive), no-code or low-code front-end frameworks (fast start, limited reach), and Python's automatic memory management (at the cost of manual memory optimization). Not every lowered threshold costs ceiling: Python has a very high ceiling despite a lower floor than C++ [slide 23]. Systems shown:
- **Whyline** (Ko & Myers, CHI '04 and ICSE '08): debugging reduces to "why" questions that are hard to answer (a high threshold). The tool analyzes program traces so users can ask "why" and "why not" questions about what just happened, shown on a Java paint app [slide 24].
- **Computational notebooks** (Head et al. 2019): automatic cleanup of Jupyter notebooks by tracking provenance across cells [slide 25].
- **Tea** (Jun et al. 2019): non-experts struggle to pick statistical tests, so users declare properties of their variables, study design, assumptions, and hypothesis, and the system selects the test. This lowers the threshold but limits the ceiling for complex models [slide 26].
- **Programming by demonstration (PBD)**: teach the computer by doing the task while it watches. The challenges are an infinite, hugely branching space of candidate programs and brittle inferred macros [slide 27]. Cypher's Eager (1991) inferred desktop macros from user behavior, with a mail-to-subject-list example on the slide [slide 28]. Gulwani's Excel Flash Fill (2011) builds a DSL of string transformations, learns from examples how to decompose it into subproblems, and uses machine learning to rank among all valid programs [slides 29-30].

### Raising the ceiling [slides 31-34]
The goal is to increase expressivity (range, and sometimes complexity, of what can be created). The method is to find untapped expressivity in the current language and position the software to expose it, "not about adding knobs" but about providing new paint colors in the palette [slide 32]. The lecture's non-programming examples are Engelbart's chorded keyset (1968) and musical instruments, where the aim is not to make the piano easy but to enable high musical expressivity [slide 33]. Jacobs et al. 2018 attach computational functions to brushes (the Dynamic Brushes environment, with a node graph beside a live stylus drawing), enabling new forms of artistic expression [slide 34].

### Programming with AI [slides 35-39]
- **AI Chains** (Wu, Terry & Cai 2022, assigned reading): chain LLM steps so that each step's output feeds the next. The slide's example rewrites critical feedback into a friendly paragraph, contrasting one direct-rewrite prompt with a chain (split points, ideate suggestions, compose points). With 20 people, chaining gave better outcomes and more transparency and control, and people debugged by "unit-testing" individual steps [slide 36].
- **Pros don't vibe** (Huang et al. 2025, assigned reading): they observed 13 experienced developers using coding agents and collected 99 survey responses. The developers valued speed but kept control of design and implementation because they cared about software quality. They steered with software-engineering practice: explicit plans, a few steps at a time, testing and review. The slide's annotated prompt sets out a plan and asks the agent to "do just step 1 now" [slide 37].
- **Who reaches the ceiling?** (Daniotti et al. 2026): a classifier over 30M+ GitHub commits estimates AI writes about 29% of US Python functions. The threshold drops for everyone, but experienced programmers capture nearly all the productivity gains. The slide's chart shows a positive estimated effect for high-experience users and roughly zero for low-experience users across commits, library use and library entry [slide 38].
- **Speed, then complexity** (He et al. 2026): open-source projects that adopted Cursor, compared with matched non-adopters, show a large but short-lived jump in velocity (commits, lines added) and a lasting rise in static-analysis warnings and code complexity. That added complexity drove the later slowdown [slide 39].

### Learning programming [slides 40-48]
- **Logo** (Papert 1980) embodies constructionist learning: people learn best when making tangible objects. Lego Mindstorms followed this mold and was named after Papert's book [slide 41]. **Scratch** (Resnick et al. 2009) inherits Logo's spirit with block-based programming of simple animations and games as a gateway for children [slide 42].
- **Teach the AI to code** (Jin et al. 2024): students teach an LLM "student" that holds misconceptions and asks why and how, a modern version of Papert's child teaching the turtle. With 40 novices it produced more knowledge-dense conversations [slide 43].
- **Online Python Tutor** (Guo 2013): embeddable step-through visualization of Python data structures and frames, with 25+ million users in 180+ countries [slide 44]. **Codeopticon** (Guo 2015) lets a tutor watch many learners code and debug in real time [slide 45]. **OverCode-style clustering** (Glassman & Miller 2015) groups student solutions, with 3,842 submissions collapsing to 862 stacks in the screenshot [slide 46].
- **Learning with AI** (Shen & Tamkin 2026): a randomized trial of 52 mostly junior developers learning a new Python library with or without AI. The AI group scored 50% vs. 67% on a no-AI quiz, did worst on debugging, and was not significantly faster (task time p = 0.391; quiz score p = 0.010) [slide 47].
- **How you use AI matters**: six usage patterns, three of which preserved learning. High scorers asked conceptual questions or generated code and then asked to understand it (Generation-Then-Comprehension, Hybrid Code-Explanation, Conceptual Inquiry). Low scorers delegated the code, relied on AI progressively more, or had it iteratively debug for them [slide 48].

### Summary [slide 49]
Programming tools usually aim to lower the threshold or raise the ceiling, and the right approach depends on which. Successful tools shift our cognitive problem representations so the task becomes more readily solvable. Tools for learning programming help externalize cognition so we can see what code is doing, or ought to be doing.

## Concepts Introduced
- [[Threshold and Ceiling]] — Myers, Hudson & Pausch framing: ease of non-expert use vs. expressivity for experts
- [[Problem Representation]] — the encoding of a task that makes it easy or hard to solve (number scrabble as tic-tac-toe)
- [[Cognitive Amplification]] — designing technology around human cognition to make people smarter
- [[Domain-Specific Language]] — a language tailored to one domain that reshapes how the task is thought about
- [[Map-Reduce]] — parallel Map then aggregating Reduce as a representation for big-data counting
- [[Programming by Demonstration]] — teaching a program by performing the task while the system watches
- [[Flash Fill]] — Excel's example-driven string-transformation synthesis with ML ranking of candidate programs
- [[Whyline]] — debugger for asking "why" and "why not" questions over program traces
- [[Malleable Software]] — a gentle slope from using tools to changing them, tools rather than apps
- [[Prompt Chaining]] — AI Chains: chained LLM steps for transparency, control, and step-level debugging
- [[Vibe Coding]] — the practice that professionals avoid in favor of controlled, plan-driven agent use
- [[Constructionist Learning]] — learning by making tangible objects, from Logo to Scratch
- [[Teachable Agent]] — an LLM "student" that students teach, surfacing their own misconceptions
- [[AI Usage Patterns and Skill Formation]] — how you use AI (conceptual inquiry vs. delegation) determines whether you learn

## Connections to Other Lectures
- **Lecture 10 (Human-Centered AI):** the "last time" slide recaps intelligence augmentation, autonomy levels, and mixed initiative. "Pros don't vibe" is a concrete case of users keeping control of a capable agent.
- **Lecture 13 (Visualization):** the Vega-Lite marks-and-encodings representation previews the grammar-of-graphics thinking there.
- **Lecture 6 (Design Tools) and Lecture 12 (Content Creation):** threshold/ceiling applies directly to creative tools, as in Figma on the diagram and programmable brushes.
- **Lecture 4 (Design Cognition) and Lecture 14 (Cognitive Models):** representation and cognitive amplification build on the cognition material, and the gulfs of execution and evaluation reappear in the DSL argument.
- **Lecture 2 (Input and Interaction):** Engelbart's chorded keyset connects to input-device expressivity.
- **cs329z and llm-agents-f24:** agent design, planning, and tool use relate to the control strategies professionals use with coding agents.
- **cme295 (LLMs):** the prompting and chaining material underpins AI Chains.

## Open Questions
- How should we measure whether a programming tool or language is "better", and for whom, given that threshold and ceiling depend on user background?
- Do AI coding agents lower the threshold for novices in practice, or mainly raise the ceiling for experts, as the GitHub analysis suggests?
- Can interfaces nudge users toward the learning-preserving AI usage patterns (conceptual questions, comprehension after generation) instead of delegation?
- If AI-driven velocity gains are followed by complexity and slowdown, what tooling or practice keeps the gains?
- What would a gentle slope from using to changing software look like when AI writes the code, and who maintains the result?
