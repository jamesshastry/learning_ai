---
type: Talk Notes
title: "Workshop: Building Agentic Apps End to End with Replit Agent"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "82"
speaker: Brandon Middleton
speaker_org: Replit
track: atlas
session_type: workshop
video: https://youtube.com/watch?v=NG1rIn7Y_7Y
tags: [ai-literacy, vibe-coding, education, replit-agent, assessment-design, agentic-apps, workforce-development]
timestamp: 2026-08-13T00:00:00Z
---

# Workshop: Building Agentic Apps End to End with Replit Agent

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Brandon Middleton (Replit)
**Video:** [YouTube](https://youtube.com/watch?v=NG1rIn7Y_7Y)

## TL;DR
Brandon Middleton, Replit's head of education, frames agentic app-building less as a
developer-tooling story and more as a lever for reimagining education itself. He argues
that the university model was designed for an era of scarce information and has degenerated
into an expensive sorting system — citing 5.7% unemployment and ~41.5% underemployment among
recent US graduates in early 2026, and a World Economic Forum projection that ~40% of workers'
skills will change by 2030. Against that backdrop he runs a live demo: an audience photo/
message "scroll wall" app he built with Replit Agent that morning, then walks the Replit
interface (prompt box, 511 integrations, light/economy/power modes with open or closed model
choice) and the end-to-end build path — prompt, publish, add a database, add APIs, add
Replit Auth. The pedagogical payload is a shift in assessment: stop asking whether the student
used AI and start asking whether they thought, verified, improved, explained, and can defend
the work — with oral defenses, recorded explanations, and portfolios of built work replacing
closed-book recall.

## Key Takeaways
- The talk's thesis: information scarcity was the original design constraint of universities,
  and with intelligence itself becoming abundant and cheap, college has drifted into being "an
  extraordinarily expensive sorting system" that conflates time served with learning and
  credentials with capability.
- Labor-market framing: ~5.7% unemployment and ~41.5% *underemployment* among recent US
  college graduates at the start of 2026; WEF projects nearly 40% of workers' current skills
  will change between 2026 and 2030.
- Live demo of an agentic app built that morning (`2084-edu.replit.app`): audience members
  uploaded photos and messages that appeared on a shared scroll wall, backed by a database
  Replit Agent provisioned.
- Replit platform tour: import from other tools, 511 personal and enterprise connectors
  (Google Drive, Dropbox, Databricks, Google Sheets, Slack, Discord), and artifact-type
  buttons (website, mobile app, design, games, slide decks) that steer the model up front.
- Three agent effort tiers — light mode (cosmetic edits like colors and copy), economy mode
  (default mid-tier reasoning), and power mode (ambitious work) — each allowing a choice
  between open and closed models.
- The end-to-end build sequence taught: first prompt (a personal portfolio page) → publish
  (which abstracts hosting, database provisioning, and security scanning) → add a database
  (with separate development and production instances) → add third-party APIs → add Replit Auth,
  which the speaker calls the highest-leverage five or six words in the whole deck.
- Assessment redesign: replace "did the student use AI?" with did they think, verify, cite,
  improve, explain their choices, defend the conclusion, and identify where the machine got it
  wrong — enforced via synchronous oral defense and recorded 5–7 minute video explanations
  (used in his Stanford d.school "Redesigning Finance" class).
- Field evidence from Replit's five-city AI literacy tour (Chicago, New York, Los Angeles,
  Atlanta, Bay Area) plus a ~75-teacher Faculty Fellows cohort running monthly webinars on
  what worked and what did not.
- Jack, a 15-year-old at Holy Trinity High School in Chicago, built a values/XP recognition
  system teachers score from their phones and that displays on lobby digital signage —
  illustrating Jack's own framing of "learning *with* AI, learning *about* AI, learning
  *beyond* AI."
- Five closing commitments: guarantee AI access for every student; redesign assessment around
  critical thinking; reward teaching innovation as seriously as research; replace the one-time
  degree with lifelong on-ramp/off-ramp learning; measure capability and mobility rather than
  rankings.
- Stated limits of vibe coding: you still need product intuition, debugging is the single most
  useful skill and is largely trial-and-error for non-technical builders, and guardrails
  (pre-publish security scans, UI validation, builder common sense) remain necessary.

## Detailed Notes

### 00:02 — Framing: human potential's big moment
Middleton opens by introducing himself as head of education at Replit and a Berkeley Haas
evening-and-weekend MBA graduate (2015) who holds a Guinness record for rapping a commencement
speech. He sets the frame: this is a talk about shifting how education and AI literacy work in
classrooms, research, higher ed and academia, and explicitly positions the field as being in an
experimentation phase with trials that will both succeed and fail. He notes he previously taught
alongside jobs at Amazon and Microsoft, and that Replit gave him a full-time role focused on
universities, K-12, and nonprofits trying to make AI literacy practical and tactical.

### 01:38 — Live demo: the agentic scroll wall
He turns the talk into a demonstration, polling the room — nearly everyone had used agents to
build something. He points the audience at a URL for an app he created that morning with Replit
Agent: attendees click a button, upload photos or leave messages, and the app assembles them into
a live scroll wall visible on the projector. Faces appear in real time. This app recurs throughout
the session as the running example for database, publish, and auth concepts.

### 03:49 — The state of higher education
Drawing on teaching "Redesigning Finance" every spring quarter at the Stanford d.school, he
relays student skepticism about tuition versus the differentiated value of being in a lecture hall
rather than on YouTube. The belief that following the prescribed path yields a job is waning. He
poses the core question: what is education *for*, how should it be delivered, and how do we build
the bridge from academia into the workforce — his own remit spans K-12 through early career.

### 04:53 — The AI literacy tour
Replit has run a ground-up listening campaign across Chicago, New York, Los Angeles, Atlanta and
the Bay Area, talking with everyone from preschool teachers to R1 researchers about what it feels
like to be a student or a teacher receiving top-down AI mandates. He shows a session in East Palo
Alto spanning ages seven to seventy-seven on resource-allocation issues, where he captured sticky
notes and phone photos, uploaded them into a Replit app, and used AI as a thinking partner in front
of a community that did not identify as engineers.

### 06:21 — Designed for scarcity, running in abundance
The historical argument: the system was designed well, for a world where information was scarce,
knowledge was locked in libraries, laboratories and lecture halls, and knowing the answer was the
evidence of learning. Today information is everywhere, answers are abundant, model costs are
dropping while model intelligence rises. He asks the uncomfortable counterfactual — if you designed
college on a blank sheet in summer 2026, would you keep lectures, 16-week semesters, attendance,
and closed-book rote recall? His verdict is that college has become an expensive sorting mechanism
(by admissions, grades, department, institution) whose output we call merit and hire against.

### 10:58 — The labor-market signal
Statistics anchor the argument: at the start of 2026, unemployment among recent college graduates
was about 5.7%, and about 41.5% were underemployed — working below their intellectual capability or
interest. He is careful to say this does not mean college has no value, but that the link between
education, capability, and opportunity is under strain. The World Economic Forum's projection that
nearly 40% of workers' skills change by 2030 leads him to hold everything with "a really loose
grip." His personal counter-model is learning, unlearning and relearning: electrical engineering at
UIUC, networking software engineering at Cisco, Haas MBA, six years at AWS, and now picking product
and design skills back up at Replit.

### 13:43 — AI as a rebuild, not another edtech gadget
He distinguishes AI from the calculator or 2003-era Google search: beyond automating grading,
paper summarization and lesson-plan generation, it is a once-in-a-century opportunity to rebuild
education around human potential. Vibe coding and agentic AI are the mechanism for individuals to
deliver on innate capability, and agentic assistants and personal tutors are now achievable within
a couple of years. He illustrates with a Grammy-winning artist who came to the Replit office not
asking about agents but wanting to build a record label that fixes streaming-royalty revenue
recognition and auditing — vibe coding as the on-ramp for a non-CS domain expert.

### 16:36 — Personal tutors and expanding teacher reach
The equity argument: affluent Palo Alto families already buy Saturday school and private STEM
tutors; agentic tutors could give the same 24-hour support to the student too shy to raise a hand
in a crowded lecture hall at 2am, or who needs an explanation in a different modality (visual
versus auditory, oral versus timed written exams). Multilingual support is another axis — speak to
Replit in any language and build apps that translate for others. He is explicit that this is not
about replacing teachers: it expands the reach of one person across 15, 50 or 100 students, and
moves the teacher from broadcaster to designer, coach, mentor, critic and community builder. What
AI cannot supply is the personal belief a teacher places in a student.

### 19:50 — Faculty Fellows and the experimentation window
With three kids (14, 10 and 7) — the oldest entering college around 2030 — he estimates the
experimentation window at roughly one to two years to try things and see what sticks. Replit's
Faculty Fellows program runs a monthly webinar for a cohort now around 75 teachers who build
experiences on the platform, put them in front of students or use them in research, and report back
on what worked, so that the next educator to dip a toe in has a shared experience to lean on.

### 21:47 — The Replit interface
An audience volunteer defines Replit as going "from idea to built AI application without the
requirement of knowing much about the technology underneath." The tour covers: the natural-language
prompt box; import from other tools; a projects page (the presentation deck itself was built in
Replit); and connectors — scrolling reveals 511 personal and enterprise integrations, so a prompt
can pull Google Drive, Dropbox, Databricks and Google Sheets before you build. Artifact-type buttons
(website, mobile app, design, games, slide deck) steer the model toward the right output. Learn and
documentation links in the bottom left carry video content for people new to vibe coding. Inside a
work session there are three modes — light for cosmetic edits, economy as the default reasoning
tier, and power for ambitious work — each with a choice of open or closed models, making model
selection part of the user experience.

### 27:58 — Responsible use and redesigned assessment
"Testing is pretty dead at this point." In his own class students record five-to-seven-minute
YouTube explanations of themselves grappling with a topic — one cohort theme was redesigning
reinsurance and the claimant experience after the LA wildfires, at claimant, insurer and reinsurer
levels — then defend the built prototype synchronously. Grading is adaptive: it accounts for the
student's year (freshman through master's) and prior engineering background, and scores design
fidelity and peer-voted collaboration rather than instructor impression alone. He reframes the
question from "did the student use AI?" to did they think, verify, cite sources, improve the work,
explain their choices, defend the conclusion, and identify where the machine got it wrong. He has
built a Replit system that lets students reflect on lectures, submit assignments, and track the
learning that happens *between* lectures and exams — which the traditional system never captures.

### 32:04 — Students in the field
Two vignettes. At a San Francisco life-sciences hackathon he judged, students used Replit for
biomarker discovery and drug-discovery work; his feedback focused on depth of thought and how many
people they surveyed rather than his own domain expertise — anyone can contribute lived experience
to a student's work. Then Jack, a 15-year-old at Holy Trinity High School in Chicago who commutes
25-30 miles, took the school's stated principles and built a recognition system: teachers award XP
from their phones for exemplar behavior, and a leaderboard runs on lobby digital signage as students
come off the buses. Jack streamed the app to the signage over Bluetooth and spoke to community
impact as much as technology, and articulated three modes — learning *with* AI (tutor, collaborator,
critic, translator), learning *about* AI (security, governance, how models and algorithms work,
taught by the single teacher in the school who had done a professional-development deep dive), and
learning *beyond* AI.

### 37:01 — Shaquille O'Neal learns to vibe code
An aside on reach: in December, Middleton and Replit founder Amjad Masad taught Shaquille O'Neal to
vibe code on set in Atlanta. His hands were too large to type, so he opened multiple browser tabs
and dictated. In 90 minutes they shipped three apps — Shaq GPT (sports Q&A, with "Charles Barkley
sucks" hardcoded for any Barkley question), Shaq Daddy (a pickup-line generator aimed at the
loneliness epidemic), and an endorsement/investment tracker for year-to-date and all-time brand
return. The point is a distribution strategy: find people with the humility to try publicly, then
have them carry it back to their audiences and alma maters ahead of back-to-school season.

### 39:32 — Five commitments
He closes the argument with five: (1) guarantee AI access for every student, from well-resourced
universities down to middle and high schools; (2) redesign assessment around critical thinking and
a spectrum rather than right/wrong answers; (3) reward teaching innovation as seriously as research,
a stark asymmetry in academia today; (4) replace the one-time degree with lifelong learning — the
Stanford adjunct "on-ramp/off-ramp" idea where you belong to the institution for life and return at
30, or at 47, with the economics still an open question; (5) measure capability and mobility rather
than rankings, holding "a funeral service for the resume, the transcript, maybe the GPA" in favor of
a portfolio of built work plus your ability, across the interview table, to narrate the forks you
faced and why you chose as you did.

### 42:49 — Vibe coding 101: the end-to-end build
The closing crash course. Collaboration first: an invite button at the top of the workspace lets
multiple developers prompt the same codebase, Google-Docs style. The first prompt for a newcomer is
a personal portfolio page — describe your career, drop in a photo, let the agent build. Publish
abstracts hosting, database setup, and security scanning so a clicked URL works for everyone.
Interactivity requires a database: his scroll wall needed one to accept images and text, and he
shows Tools → Database, with separate development (22 rows) and production (32-33 rows) instances
illustrating the pre-publish/post-publish split. Then APIs — weather, time-series stock data,
Shopify — pulled in on load. The highest-leverage line in the deck is "add Replit Auth to my app":
five or six words yields a login portal with Google, Apple and the usual providers, so users can
persist sessions, images and text.

### 47:52 — Proof of work over transcripts, and the limits
A Penn State story: four graduates visited the Replit office; in college they had each taken the
lead on one of four classes per semester, taught the material back to the group, and spent the
reclaimed time building businesses — four businesses across four years, each founder reaching about
$1M ARR. It reframes his goal for the education team: learn, monetize, and walk across the stage
with zero debt. He ends on the honest limits of vibe coding — you need some understanding of how
product building works; unfamiliar errors can be screenshotted and dragged into the same Replit
Agent you build with, so you get unstuck without waiting for a human; debugging is the most useful
skill on the list and is trial-and-error time spent with the agent; and guardrails matter, with
pre-publish security scans and platform protections complemented by the builder's own judgment about
what is appropriate.

## Notable Quotes
- "College has become this extraordinarily expensive sorting system."
- "We've confused the credentials with a student's capability to actually perform and sometimes we've confused sorting students throughout four or five years with actually educating them."
- "The question should no longer be did the student use AI? But better questions that we should be asking ourselves as educators are, did the student actually think? Did the student verify the work that they put forward?"
- "We should stop designing assessments around stuff that machines can do well and start designing with the human being in mind."
- "The same tool that you're using to build out your application is the same Replit Agent that you can ask questions to in order to get unblocked."

## Concepts Introduced
- [[Vibe Coding]] — Building software by describing intent in natural language to an agent rather than writing code directly.
- [[Replit Agent]] — Replit's embedded agentic builder that turns prompts into deployed full-stack apps and doubles as the debugging assistant.
- [[AI Literacy Tour]] — Replit's five-city ground-up listening campaign with teachers, students and researchers on what AI literacy should mean in practice.
- [[Learning With / About / Beyond AI]] — A three-mode framing for AI education: using AI as tutor, studying how AI works, and learning the non-technical domain knowledge the project demands.
- [[Assessment Redesign]] — Shifting evaluation from closed-book recall toward oral defense, recorded explanations, verification and reasoning trails.
- [[Proof of Work Portfolio]] — Replacing GPA, transcript and resume with a portfolio of built artifacts plus the ability to narrate the decisions behind them.
- [[Agent Effort Modes]] — Replit's light / economy / power tiers, each with open- or closed-model selection, matching model cost and reasoning depth to task ambition.
