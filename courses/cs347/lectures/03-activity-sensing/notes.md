---
type: Lecture Notes
title: "Activity Sensing"
course: CS 347 HCI Foundations & Frontiers
university: Stanford
lecture_id: "03"
slide_url: https://stanfordhci.github.io/cs347-fall-2026/assets/slides/03-activity-sensing.pdf
tags: [ubicomp, activity-sensing, commodity-sensing, infrastructure-mediated-sensing, behavior-change, health-sensing, privacy, contextual-integrity, llm-coaching]
timestamp: 2026-09-30T00:00:00Z
---

# Activity Sensing

**Course:** CS 347 HCI Foundations & Frontiers
**Slides:** [PDF](https://stanfordhci.github.io/cs347-fall-2026/assets/slides/03-activity-sensing.pdf)
**Source:** Slides only (no recording published)
**Readings:** Nandakumar, Gollakota & Sunshine, "Opioid Overdose Detection Using Smartphones" (2019); Jörke et al., "Bloom: Designing for LLM-augmented behavior change interactions" (CHI 2026)

## TL;DR
The lecture argues that ubiquitous computing should aim at long-lived activities and societal problems (health, aging, neurodiversity, sustainability) instead of short, screen-bound tasks. It covers two sensing recipes for that goal. Commodity sensing repurposes hardware people already carry, such as phones and watches. Infrastructure-mediated sensing puts one sensor on existing infrastructure such as power lines, water pipes, Wi-Fi, and HVAC. It then turns to the cost side, privacy. It uses a campus sensor controversy, the privacy paradox, and Nissenbaum's contextual integrity (norms of appropriateness and norms of distribution) to show why public-versus-private is the wrong frame for ubicomp, and it ends with the limits of translating that theory into design.

## Key Takeaways
- **Usability of short tasks is not the whole of HCI.** The slides cite Dourish's "legitimacy trap" (2019): the task-based usability argument that once justified HCI now keeps apps at the center of attention. Ubicomp's answer is to scope design around long-lived activities and resilient societal challenges. The test is whether computing can produce the data or intervention that moves the needle, and the answer may be "no."
- **The commodity-sensing recipe is a template question.** "Can we unobtrusively detect ___ using commodity smartphones?" Unobtrusive means little active user participation. Commodity means widely available and mass-produced. The pipeline is the same sensing-and-recognition pipeline as the previous input lecture, optionally with novel sensors that could later ship in phones or watches.
- **Phones can sense surprising physiology.** Examples: blood pressure from accelerometer plus camera timing (Wang 2018), and breathing cessation from an inaudible FMCW sweep reflected off the chest into the microphone (Nandakumar et al. 2019). The slides sum up the mental-health literature (stress, depression, loneliness, psychotic relapse) as a "(qualified) yes."
- **Infrastructure-mediated sensing avoids instrumenting people.** One sensor on a shared infrastructure sees many events: electrical noise on a single outlet, pressure transients at one outdoor faucet, Doppler shifts in Wi-Fi, and pressure changes in HVAC ducts. Classification of the signal does the rest.
- **Sensing is only half of a behavior-change system.** Eco-feedback displays (Froehlich 2012), UbiFit, and LLM coaches such as GPTCoach and Bloom are the intervention side. Design fiction (Fit4Life) asks whether feedback is persuasion or coercion and whose idea of fitness is being enacted.
- **Privacy cannot be reduced to private versus public.** The privacy paradox (Acquisti 2015) shows people say they care and then give data up anyway, so "transparency and control are simply not enough." Contextual integrity says a privacy violation occurs if and only if norms of appropriateness or of distribution (flow) are violated.
- **Contextual integrity diagnoses but does not prescribe.** One design pattern is explicit opt-in. LLMs might become better "contextual integrity machines" because they understand more of our norms, but they will still make mistakes.

## Detailed Notes

### Framing: Tasks, Usability, and the Legitimacy Trap [slides 5–9]
- Traditional human-centered design improves usability for well-defined, short-duration, focused-attention tasks. That success made HCI and UI design commonplace, but at a cost: apps sit at the front of attention instead of being backgrounded as in ubiquitous computing.
- The slides call this a legitimacy trap [Dourish 2019]. The task-based usability argument used to justify HCI is now holding it back.
- Ubicomp's response is "Hell, no" to this reductive, app-centric view. As technology diffuses, its biggest impact may be on education, health, sustainability, and issues facing a wider cross-section of the population, which puts the scope of a design well beyond typical app bounds.
- Many of the day's goals fall under **behavior change**: designs that shape what we do and when. The motivating thoughts on the slides are "If I only knew how much I was doing, I'd stop," "If only I got a reminder at the right time," and "If only I could know if my elderly grandmother were at risk." Duolingo is the pictured example of an app that changes behavior.
- Where to focus: identify a long-lived activity or resilient societal challenge, then ask whether computing can produce the data or intervention needed to move the needle. The slide answers "no" is possible, but sometimes "Yes!"

### Commodity Sensing: The Recipe [slides 10–11]
- Template: "Can we unobtrusively detect ___ using commodity smartphones?" Unobtrusive means without much active user participation. Commodity means widely available and mass produced.
- The recognition pipeline is the same one as in the input lecture. It may also use novel sensors that could feasibly be integrated into a smartphone or smartwatch.

### Physical Health [slides 12–13]
- **Blood pressure** [Wang et al. 2018, Seismo]: measure the delay between the heart pumping (phone accelerometer held on the chest) and blood arriving in a finger artery (phone camera with the flashlight on).
- **Opioid overdose** [Nandakumar, Gollakota, Sunshine 2019, assigned reading]: the phone emits an inaudible frequency sweep (FMCW). It bounces off the person and returns to the microphone. Chest motion modulates the return time, from which a breathing rate is derived, so breathing cessation can be flagged.
- **UbiFit** [Consolvo et al. 2008]: the first system to show that exercise interventions could work with commodity sensors and readily available glanceable interfaces over long periods. The slide pairs it with a flower-garden phone display and a modern Apple Watch "Close your rings" notification.
- Frontiers, some now shipping: eating detection from smartwatch inertial sensing [Thomaz, Essa, Abowd 2015]. Data-driven answers to personal questions, such as whether busy days cause weight gain or exercise improves sleep [Bentley et al. 2013].

### Mental Health [slides 14–15]
- **Stress:** from the voice [Lu et al. 2012, StressSense], from grip pressure on mouse and keyboard [Hernandez et al. 2014], and from steering-wheel grip in a car [Paredes et al. 2018].
- **Depression, loneliness, isolation:** smartphone-based detection [Wang et al. 2018b; Xu et al. 2019; Nepal et al. 2024, MoodCapture, which uses in-the-wild phone images]. Behavioral phenotypes of loneliness [Doryab et al. 2019].
- **Mental changes:** detecting psychotic relapse before it would typically be diagnosed [Ben-Zeev 2017; Wang et al. 2016, CrossCheck].
- Slide 15 states that the answer to all of these questions is now a "(qualified) yes."

### Elder Care and Neurodiversity [slides 16–17]
- **Aging in place:** the Aware Home [Kidd et al. 1999] as a living laboratory. Detecting falls without a smartwatch using commodity Wi-Fi [Palipana et al. 2018, FallDeFi]. Measuring movement and activity in the home with radio waves, with Parkinson's gait as the application [Liu et al. 2022].
- **Neurodiversity (autism):** reduce caregivers' effort in capturing data about children [Kientz et al. 2007]. Build interactive tools for communication with caretakers [Hayes et al. 2010; Choi et al. 2025, AACessTalk]. Build tools for practicing social skills [Escobedo et al. 2012, MOSOCO; Koegel et al. 2025, an RCT of AI-improved empathetic statements].

### Infrastructure-Mediated Sensing: Sustainability [slides 18–25]
- Second recipe: "Can we unobtrusively detect ___ using a sensor in the environment?" The goal is to avoid instrumenting people at all. It again uses a machine-learning classification pipeline and relies on infrastructure already in the environment. This is **infrastructure-mediated sensing** [Patel et al. 2008].
- Motivation: knowing which appliances and activities drive most energy and water consumption would show how to reduce use, but we cannot fit every socket with a sensor.
- **Electrical** [Patel et al. 2007]: plug one sensor (custom powerline interface, USB data acquisition/oscilloscope, PC) into a single outlet and listen to electrical noise on the power line when appliances are switched or running.
- **Water** [Froehlich et al. 2009, HydroSense]: a single pressure sensor on an outdoor hose faucet with a wireless transmitter. Because the pipes are connected, it sees valve open and close events. Slide 23 shows distinct pressure-transient signatures for faucet, toilet, and tub, each with a stabilized pressure drop.
- **Eco-feedback** [Froehlich et al. 2012]: a kitchen display showing daily average consumption by fixture (the example shows 69.3 gallons per day) and weekly patterns. Slide 25 is a dense wall of the many prototype visualizations explored for fixture-level water data.

### Infrastructure-Mediated Sensing for Input [slide 26]
- Wi-Fi: minute Doppler shifts and multipath distortions in reflected signal as people move enable whole-home gesture recognition [Pu et al. 2013] and multi-person 3D pose estimation [Yan et al. 2024, Person-in-WiFi 3D].
- HVAC: walking through doorways causes momentary pressure changes in the ductwork, which lets a system infer where you likely are [Patel, Reynolds, Abowd 2008].

### Privacy: A Campus Deployment as Case Study [slides 27–31]
- The class unpacks an MIT Technology Review story (Guo and Ryan-Mosley, 2023) about CMU researchers building a "privacy-preserving" smart sensor, Mites, and then being accused of violating colleagues' privacy.
- Slide 29 pairs excerpts. The project goal was a "safe, secure, and easy-to-use IoT infrastructure," with a long-term vision of sustainability and aging-in-place use cases such as telling a person with memory loss that the oven is on. The Mites recorded no video, and any audio was scrambled so it could not be reconstructed. Critics still objected: the sensors were installed without consent and could later be turned on, and social-impact researchers felt they were subject to experimental surveillance. One critic said they were "not willing to accept the premise of ... a future where there are all of these kinds of sensors everywhere."
- Slide 30 poses the ethics questions: are these tools ethical to deploy, by whom, and with or without consent? The tradeoff is privacy and autonomy against lack of access to mental health services. The slide shows the Banbury Forum consensus statement (Mohr et al. 2021) and an ethics-of-digital-mental-health paper (Martinez-Martin et al. 2020).
- **Design fiction** [Purpura et al. 2011, Fit4Life]: a speculative persuasive-technology system with sensors (eating-recording earpiece, heart-rate monitor, weight-sensing shoe insert, a "metabolic lancet" drawing blood from the toe), a phone app that schedules feedback, and a support cloud that posts progress to social media. The slide asks whether these strategies are persuasion or coercion and whose idea of fitness is enacted.

### LLM Coaching [slides 32–33]
- Bloom [Jörke et al. 2026, assigned reading] and GPTCoach [Jörke et al. 2025] use an LLM to give coaching feedback on physical activity. Bloom's screenshot shows an LLM health coach (Beebo, a bee), a "Today" homescreen with a garden metaphor, a weekly plans and progress summary, push notifications, and an ambient lockscreen display.
- "Not perfect yet though": slide 33 shows a January 2026 article where ChatGPT Health was given 29 million steps and 6 million heartbeat measurements and "drew questionable conclusions that changed each time I asked," and a May 2026 headline that Google's Fitbit Air AI coach is "already hallucinating."

### Privacy Paradox and Contextual Integrity [slides 34–40]
- **Privacy paradox** [Acquisti et al. 2015]: people profess strong concern but readily give privacy up in practice, so "providing transparency and control are simply not enough." Slide 35 shows Ring's "Search Party" Super Bowl ad and an EFF critique (Lipton, Feb 2026).
- **Why public/private fails:** health data is "private," a job on one's website is "public," and Stanford ID RFID usage is "private." But can RFID usage be fully private? What if a smartwatch sells aggregated insights to advertisers? Is public online art fair game for training generative AI?
- **Contextual integrity** [Nissenbaum 2004]: information is shared within contexts that carry norms. *Norms of appropriateness* say what is OK to reveal in a context (medical history to a doctor, less so to a bank). *Norms of distribution* say what may be shared beyond the original disclosure (a friend's secrets do not travel on, and companies use what you explicitly share at sign-up).
- The claim: a privacy violation occurs if and only if norms of appropriateness or flow are violated. Consequence: personal information is "always tagged with that context and never 'up for grabs'," so you never get universal consent.
- Exercise (slide 39): a Microsoft AI chief's remark that AI may learn from publicly available web content under fair use versus more than 10,500 artists signing a letter against unlicensed AI training. How does contextual integrity explain the friction?
- **Into design:** contextual integrity diagnoses issues but offers few solutions amenable to design. Explicit opt-in is one pattern (iOS "Ask App Not to Track" prompt; the affirmative-consent platform design of Im et al. 2021). LLMs might be better "contextual integrity machines" but will still err.

## Concepts Introduced
- [[Activity Sensing]] — inferring what people do over long periods from sensor data, often passively
- [[Commodity Sensing]] — repurposing widely available hardware (phones, watches) as sensors
- [[Infrastructure-Mediated Sensing]] — one sensor on existing infrastructure infers many activities
- [[Unobtrusive Sensing]] — detection that needs little active user participation
- [[Behavior Change Technology]] — designs that shape what people do and when
- [[Legitimacy Trap]] — Dourish's argument that task-based usability now constrains HCI
- [[Eco-Feedback]] — showing people resource consumption data to reduce energy and water use
- [[Acoustic Respiration Sensing]] — FMCW sweeps from a phone speaker reflected off the chest to estimate breathing
- [[Design Fiction]] — speculative designs used to provoke ethical discussion
- [[LLM Health Coaching]] — LLM-generated coaching feedback for physical activity (GPTCoach, Bloom)
- [[Privacy Paradox]] — stated privacy concern coexisting with willing data disclosure
- [[Contextual Integrity]] — Nissenbaum's framework: privacy as respect for context-specific norms
- [[Norms of Appropriateness]] — what is OK to reveal in a given context
- [[Norms of Distribution]] — what is OK to share beyond the original disclosure
- [[Explicit Opt-In]] — design pattern requiring affirmative consent before data use

## Connections to Other Lectures
- **Lecture 01 (Ubiquitous and Tangible Computing):** the ubicomp vision of technology receding into the background is the premise here, and "long-lived activities" is its modern target.
- **Lecture 02 (Input and Interaction):** the sensing-and-recognition pipeline is reused, here with passive signals instead of deliberate input.
- **Lecture 09 (Societal Computing):** the privacy, consent, and surveillance threads come back in a broader social frame.
- **Lecture 10 (Human-Centered AI):** LLM coaches and the "contextual integrity machine" idea tie to human-centered AI, including error and trust.
- **Lecture 13 (Visualization):** eco-feedback displays are an information-visualization design problem.
- **Lecture 15 (Methodology):** field trials (UbiFit) and sensing-validity studies raise evaluation questions.
- **Other courses:** cme295 (LLMs) for the model behavior behind coaching hallucinations. cs329z and llm-agents-f24 for agentic systems that act on personal data, where the opt-in question becomes sharp.

## Open Questions
- When is "qualified yes" good enough for deployment? What error rates are acceptable for overdose or relapse detection?
- Who decides whether a sensor deployment is ethical when those affected (colleagues, family, residents) differ from those who benefit?
- If transparency and control do not change behavior, what design mechanisms actually protect contextual norms?
- Can an LLM reliably infer the norms of a context, and what happens when it errs about distribution norms?
- How should feedback systems separate persuasion from coercion, and whose model of health should they encode?
