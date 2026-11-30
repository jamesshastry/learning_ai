---
type: Talk Notes
title: "Human Methods, New Material: AI for the Classroom"
conference: config-2026 Config 2026 (AI talks)
organization: Figma
talk_id: "20"
speaker: Mubarak Marafa & Wendy Liao
speaker_org: Goodnotes
session_type: talk
video: https://youtube.com/watch?v=fLF8dwbC74o
tags: [ai-product-design, edtech, user-research, ethnography, participatory-design, ai-grading, ai-tutor, vibe-coding, handwriting-recognition]
timestamp: 2026-11-29T00:00:00Z
---

# Human Methods, New Material: AI for the Classroom

**Conference:** Config 2026 (Figma)
**Speaker:** Mubarak "Mobi" Marafa & Wendy Liao (Goodnotes)
**Video:** [YouTube](https://youtube.com/watch?v=fLF8dwbC74o)
**Format:** ~21 min talk

## TL;DR
A zero-to-one product designer (Mobi) and a former classroom teacher turned learning-and-development specialist (Wendy) tell how Goodnotes spent three years building **Classroom (now Goodnotes Education)**, growing from a two-person team to 30. Their argument: AI is the "new material" that speeds up the *create* stage of the design loop, but what made the AI features land was the "human methods" around it. They put the team physically in classrooms, ran group coffee sessions with teachers, joined teacher conferences and hackathons, and treated one teacher as a co-author of the product. Observation turned up workarounds that interviews never would have. Teachers unstapled submissions to sort them by page so they could mark in context. Teachers used form builders they hated, only to get the analytics afterwards. Those findings led to the product's two main features. One is a **split view that shows every student's page N side by side**. The other is an **AI grading feature that reads handwriting and clusters student answers**, so a teacher marks a cluster once and the mark applies to every student in it. Later, Mobi went from prompting ChatGPT inside a node editor to vibe-coding a rough platform he could send straight to Wendy, which led to a **teacher-guided AI tutor**. The tutor watches students' *handwritten* work and gives hints in place. There is no chat box and it doesn't hand over answers. The sharpest point: "People don't tell you what they do, they tell you what they think they do." The faster AI makes building, the more you need to stay close to your users.

## Key Takeaways
- **AI is a new material, but the methods stay human.** The talk's frame is that AI changes how fast you can build, not how you work out what to build. The closing line is "don't abandon your humans in the age of AI."
- **The opportunity came from usage data, then needed observation.** Of Goodnotes' 27M monthly active users, about 3.5M were teachers using the app in ways the team didn't understand. The data showed *that* teachers were there, and only fieldwork showed *how* they used it.
- **Digitization often substitutes rather than innovates.** In COVID-era remote teaching, teachers downloaded digital submissions, printed them, marked by hand, scanned them back to PDF and returned them. Going digital didn't remove the admin load. It made it invisible and, as the speakers put it, "twice as heavy."
- **The say-do gap is real.** "People don't always tell you what they do. They tell you what they think they do." The page-sorting workaround (unstaple, re-pile by page, mark, restaple) never came up in interviews. The team only learned it by watching teachers in their "natural habitat."
- **Shed the physical constraints of paper.** Because digital paper isn't bound by staples, the team split every student's work into one view of the same page. Marking in context became the cornerstone feature.
- **Small interactions matter.** Swiping through a whole class's work with one gesture was deliberately designed to feel "fun and seamless." Built-in screen share let teachers show a student's work to the class while protecting privacy.
- **Look past the literal request to the underlying need.** Teachers used form-filling tools to set homework. Read at face value, that suggests building a form builder. In the room, the team learned teachers hated forms and only used them for the analytics that came afterwards.
- **AI grading by clustering handwritten answers.** Goodnotes' handwriting recognition reads each question and each student response, then groups similar answers. The teacher marks a cluster once and the mark goes to every student in it. The output is a quick view of which groups got it right, plus performance analytics.
- **"Sprinkle" AI where the human insight already points.** The AI features came out of observed pain (marking time, need for analytics). They weren't added for their own sake.
- **Teaching has work before, during and after work.** Planning and finding resources come before. Teaching, adapting and managing the room's energy happen during. Marking, feedback and admin, often in the evening, come after. Watching a single 45-minute lesson only shows the middle.
- **Group sessions beat one-on-one interviews for tacit workflows.** Alone, users give idealized, tidy versions of their work and leave out hacks they've internalized as "part of the job." In group coffee sessions, teachers set each other off ("wait, you do that too?"), and those floodgate moments became product insights.
- **Immerse the whole team, and keep doing it.** Engineers and designers sat in classrooms, and they still go back, most recently weeks before the talk. They saw what data can't show: students losing focus, teachers adapting on the fly, and creative misuse of the app.
- **Bugs mean something different in context.** A crash isn't just a support ticket. With 30 ten-year-olds, the lesson stops and the teacher has to win the room back. Seeing that firsthand made the team care, and it turned users into partners.
- **Go where users go, as a participant.** Mobi attended teacher conferences and talks as a participant, not an observer. Goodnotes also brought 40 teachers into the office for a hackathon / jam session.
- **Users want to be co-authors, not testers.** Wendy's message is to invite users in "not just to test what you have built, but to help solve the problem with you." The relationship went past a transaction to a "shared investment."
- **AI speeds up the create stage of the design loop.** The loop is see, hear, learn, create, share. AI mainly sped up *create*, so Mobi could turn teacher insights into working artifacts within days.
- **Prompt prototypes aren't testable artifacts.** Mobi's first AI tutor was a prompt ("gaslighting ChatGPT into being a teacher") inside a complex node editor, which he couldn't hand to a teacher. Vibe coding a rough, unpolished platform made it something Wendy could just "play with."
- **Teacher-guided, handwriting-native AI tutor.** Teachers "imbue intelligence into a question" (guidance on how to help). Students get hints on their handwritten work wherever they are, without switching to a chatbot and typing prompts. The AI reads what they write and guides them toward the answer instead of giving it.
- **Use the users' language and make their thinking visible.** The pitch is "the chalkboard of the future." Great products "are not built for people, they are built with people."

## Detailed Notes

### 00:14 — Framing: human methods, new materials
The talk is about staying grounded and connected to users (here, educators) while working with a new material (AI). Over three years of building Classroom, now **Goodnotes Education**, the main lesson was human connection: "never letting your humans get too far away from you, even when you're working with robots."

### 01:05 — Who they are
**Wendy** is an educator by training who spent years managing the "beautiful, productive, unpredictable chaos of teaching." She's now a global learning-and-development specialist at Goodnotes covering onboarding, training and day-to-day classroom use across markets and partner schools. She doesn't code or do UI design. **Mobi** has been at Goodnotes about five years and focuses on zero-to-one products. Classroom was a passion project that grew from a two-person team to 30 over three years.

### 02:43 — Why Goodnotes built Classroom
Goodnotes is a digital paper app for writing, thinking, learning and organizing. Of 27M MAU, about 3.5M were teachers, using it in surprising ways nobody on the team understood. Growth came through word of mouth: students taught each other, and that's how Goodnotes got into classrooms. Teachers then started "hacking their way" into using it. Wendy and Mobi met at the end of COVID, when he wanted to listen and learn and she had "a front seat in the classroom."

### 04:03 — COVID and the substitution trap
Remote teaching felt like a frontline crisis. Schools and teachers weren't prepared, and many still aren't, because education isn't a tidy corporate process. Wendy noticed teachers weren't innovating, only substituting. The homework example: the teacher uploads a worksheet to the LMS, the student completes it digitally, then the teacher prints it at home, marks by hand, scans it back to PDF and returns it. Even when work stayed fully digital, teachers were stuck in an endless download, open, feedback, save, return loop. "We were promised that the technology would set us free," but the admin load "simply became invisible," and heavier.

### 05:38 — The page-sorting workaround and the say-do gap
Even in fully manual workflows, teachers optimized for marking in context. They unstapled assignments, re-piled them into all the page ones, all the page twos and so on, marked each pile, then restapled and returned them. Mobi calls this "mind-blowing." The method lesson is that you don't get this from standard interviews or analytics, because people describe what they think they do. The team got it by standing side by side with teachers and physically entering the classroom. "True empathy isn't a line in a design brief."

### 06:58 — First features: swipe navigation and split view
- **Swipe through a whole class's work** with one gesture, designed to be fun and seamless.
- **Screen share** built in, so a teacher can show a student's work to the class while protecting student privacy.
- **Split / multi-student view:** without paper's physical limits, each student's work is split by page and shown in one view, so teachers mark the same question across the class in context. This became the cornerstone feature. A teacher testimonial says it gives every student a more equal chance at instant feedback and makes storing, marking, assessing and tracking progress easier.

### 08:35 — AI grading: clustering handwritten answers
Teachers set homework with form-filling tools. Taken literally, that points to building a form builder in Goodnotes. Being in the room showed they *hated* forms and only used them for the analytics, which mattered for grading. The design question became: what if handwriting technology could understand the question and the student responses, then **automatically sort responses into clusters**? The teacher marks a cluster and the mark applies to every student in it. The "Smart AI grading" view shows which students or groups got the correct answer and supports performance analysis. Teacher testimonials say it saves time, makes mundane tasks easier, and that "there is no way in which we would ever want to go backwards."

### 10:30 — How it worked: relationship first
Wendy credits the relationship. Every teacher has a "secret dream" of building apps, and her conversations with Mobi turned into "therapy sessions" where she vented and the feature-request list kept growing. Mobi did his research inside Goodnotes itself and shows his own research notes in the product.

### 11:20 — The whole teaching journey
A designer watching a 45-minute lesson might think they know how teachers work. That lesson is only the starting point. There's **work before work** (planning lessons, finding resources), **work during work** (teaching, adapting, managing energy in the room) and **work after work** (marking, feedback and admin, often in the evening). To understand teaching you need the whole journey, not just observed lessons.

### 12:21 — Group coffee sessions as a research method
The "secret sauce" was getting teachers together for informal panel-style coffee sessions instead of one-on-one interviews. Alone, users give idealized workflows or leave out hacks they consider "just part of the job." In a group, one teacher's story prompts another ("wait, you do that too? I thought I was the only one"), the floodgates open, and teachers remind each other of odd workflows. Each of those became a candidate product insight.

### 13:35 — Putting the product team in the classroom
The team didn't stop at coffee meetings. Engineers and designers sat in classrooms, as an ongoing practice rather than a one-off. They were back weeks before the talk. They saw what data can't show: students losing focus, teachers adapting in the moment, and the app used creatively beyond its purpose. "The data stopped being the numbers on the spreadsheets." Wendy's reframe of bugs: a crash in front of 30 ten-year-olds stops the lesson, and the teacher has to win the room back. Because the team saw this, they cared, and teachers became partners who gave honest feedback and bold ideas, shaping the app instead of just adapting to it.

### 15:22 — Conferences and a 40-teacher hackathon
Mobi went to teacher conferences and talks as a participant. Goodnotes hosted a hackathon / jam session for 40 teachers in its office. Bringing teachers and product teams together showed the real context behind feedback and how urgent the problems were, and it still shapes Goodnotes Education decisions.

### 16:20 — Why it worked: a shared goal and co-authorship
The two worlds (classroom chaos, and the people with product and design skills) shared one goal: **reduce admin burden to make room for the joy of teaching and learning**. Wendy's message: step outside the design bubble. Users don't want to wait for the next feature. They want to be your closest partners, so invite them in to solve the problem with you, not just to test what you built. Mobi: it was a shared investment, and teachers became co-authors of the product. Wendy says she became "a teacher who also designs."

### 18:03 — Where AI enters the process
Mobi acted like Wendy's best friend, constantly sending her ideas and features. AI is how he moved that fast. The familiar design loop is **see, hear, learn, create, share**, and a couple of years ago AI greatly sped up the *create* stage. His first step was prompting ChatGPT into playing a teacher, working out which prompts could produce product behavior. The example was an **AI tutor** that gently guides students toward the answer instead of giving it. That prototype lived in a complicated node editor that he couldn't give to Wendy.

### 19:08 — From node editor to vibe-coded platform to product
Next he **vibe coded** a rough platform ("not pretty, not meant to be seen by end users") and sent it to Wendy: "play with this, try it, let me know what you think." The shipped version is a teacher-guided AI tutor. Teachers add guidance to a question, and students can get help on their **handwritten** assignments anytime, anywhere. Students don't go to an AI and type prompts back and forth. They just write their homework, and the AI sees what they're writing, follows the teacher's guidance and helps as they go. "We learned the languages the teacher spoke, and then we made their thinking visible through the product."

### 20:17 — Close
Goodnotes as "the chalkboard of the future." Wendy: great products "are not built for people. They are built with people." Mobi: "Don't abandon your humans in the age of AI. Go and find your humans."

## Notable Quotes
- "People don't always tell you what they do. They tell you what they think they do." [06:27]
- "We were promised that the technology would set us free, but the administrative load did not disappear when we went digital. It simply became invisible." [05:24]
- "When you interview a user alone, they tend to give you idealized, neat versions of their workflows." [12:58]
- "Invite them in, not just to test what you have built, but to help solve the problem with you, because that is where the real innovation begins." [17:14]
- "Don't abandon your humans in the age of AI. Go and find your humans." [20:39]

## Concepts Introduced
- [[Say-Do Gap]] — users describe what they think they do, not what they actually do
- [[Ethnography]] — understanding users by observing and joining their real context, here the classroom
- [[Digital Substitution Trap]] — digitizing a workflow without redesigning it, so the admin load just moves
- [[Invisible Administrative Load]] — overhead that grows but becomes harder to see after going digital
- [[Mark-in-Context Split View]] — every student's page N shown side by side for marking
- [[Need Behind the Request]] — designing for why users do something (analytics), not what they do (forms)
- [[Handwriting-Based Answer Clustering]] — AI groups handwritten responses so a teacher marks each cluster once
- [[Whole-Journey Observation]] — studying work before, during and after the visible task
- [[Group Storytelling Sessions]] — informal group sessions where users prompt each other to reveal tacit hacks
- [[Product Team Immersion]] — engineers and designers going back to the field repeatedly
- [[Participatory Design]] — users as co-authors who solve problems with the team
- [[AI-Accelerated Create Stage]] — AI compresses the "create" step of the see/hear/learn/create/share loop
- [[Prototyping with Prompts]] — early prompt-only prototypes, which non-builders can't easily test
- [[Vibe Coding]] — quickly building a rough, shareable platform so a user can try the idea
- [[Teacher-Guided AI Tutor]] — a tutor that reads student handwriting and gives teacher-shaped hints, not answers

## Connections to Other Talks
- **14 Own the Loop: How Designers and Researchers Win with AI Evals** — another case for researchers staying close to real usage. That talk does it through evals, this one through ethnography.
- **15 Designing with Confidence in an AI-Powered World** (UserTesting) — user research practice when AI speeds up production.
- **07 Figma Deep Dive: Make** and **13 AI Will Upend Your Process, for the Better** — vibe-coded prototypes compressing the create stage, which is Mobi's node-editor-to-platform path.
- **19 Designing the Product That Can Do Anything** and **17 Design for the Future of Apps** — the Goodnotes tutor is a counterexample to chat-box AI, since the interaction stays in the user's existing medium (handwriting).
- **04 Writing for Humans in an AI World** — speaking the user's language and keeping humans at the center of AI products.
- **cs347 (HCI)** — ethnography, participatory design, design empathy, and contextual observation versus interviews.
- **agentic-ai-summit-2026** — education and tutoring agent talks, where "guide, don't answer" tutoring is a recurring design constraint.

## Open Questions
- How accurate is handwriting-based clustering on messy or partially correct answers, and how do teachers override or split a wrong cluster before a mark spreads to every student in it?
- What evals, if any, keep the AI tutor from giving away answers, and how is the teacher's "imbued" guidance represented to the model?
- Does group-session research add its own bias (dominant voices, shared folklore), and how did the team check group insights against observation?
- How does the team keep this depth of user contact as it scales beyond one close teacher partner and a 30-person team?
- What privacy and consent rules govern AI reading children's handwritten work?
