---
type: Lecture Notes
title: "Societal Computing"
course: CS 347 HCI Foundations & Frontiers
university: Stanford
lecture_id: "09"
slide_url: https://stanfordhci.github.io/cs347-fall-2026/assets/slides/09-societal-computing.pdf
tags: [societal-computing, feminist-hci, algorithmic-management, gig-economy, algorithm-audits, folk-theories, jury-learning, societal-objective-functions, hci-policy, ai-persuasion]
timestamp: 2026-10-21T00:00:00Z
---

# Societal Computing

**Course:** CS 347 HCI Foundations & Frontiers
**Slides:** [PDF](https://stanfordhci.github.io/cs347-fall-2026/assets/slides/09-societal-computing.pdf)
**Source:** Slides only (no recording published)
**Readings:** Bardzell, "Feminist HCI: taking stock and outlining an agenda for design" (CHI 2010); Piccardi et al., "Reranking partisan animosity in algorithmic social media feeds alters affective polarization" (Science 2025)

## TL;DR
User-centered design says "care about people", but it has no explicit theory of power, so it cannot say *which* people. The lecture follows Winner's "Do Artifacts Have Politics?" through three moves. First, it shows how technologies that began with promise (social media, ubiquitous sensing, the gig economy, chatbots, ChatGPT in schools) went wrong at societal scale, with the gig economy as a worked tightrope case. Second, it treats design as a lever for impact: community-led work, worker-led audits, feminist HCI, and codesigning policy with technology. Third, it applies HCI's tools for interfaces (how people understand, manipulate, and are influenced by a system) to algorithms. That covers folk theories, audits of ads, bail, health, and language models, the weakness of industry practice and of audit law, and design responses such as jury learning and societal objective functions for feed ranking.

## Key Takeaways
- **Artifacts have politics, and "I'm just an engineer" is not a defense.** The lecture opens with Langdon Winner (1980) and the "How it started / How it's going" slide pairs [slides 3–12]. Each pair sets an optimistic early framing against later harm: Egypt 2011 vs. Romania's canceled 2024 election, Weiser's "invisible" computing vs. facial recognition in smart glasses, and ChatGPT as a teaching tool vs. "Everyone is cheating their way through college."
- **User-centered design lacks a theory of power.** "Care about people" leaves open which people, so the default "user" quietly wins [slide 6]. Feminist HCI (Bardzell 2010) supplies a function f(x) that does two things. It exposes implicit assumptions (the "genderless" user is implicitly gendered), and it moves attention from the default user to the marginalized [slides 21–23].
- **Design can be a lever, not just a critique.** HCI has acted as a canary in the coal mine (Turkopticon, Ghost Work, "Future of Crowd Work"), but it can also pair with communities and challenge structural inequality. Worker-led audits (Shipt, FairFare) are the model [slides 16–20].
- **Policy is something that gets designed, so codesign it.** Technologists should treat technology and policy as one design problem. Even the EU's 2024 Platform Work Directive ("humans oversee automated decisions") raises the open question of how to do that rigorously [slide 25].
- **An algorithm is an interface.** The same questions apply: how do people understand it, manipulate it, and how does it shift their attitudes and behavior? When people cannot form a mental model they form a folk theory, and AI systems can shift beliefs and relationships without anyone intending it [slides 27–31].
- **Audits make harm visible, but practice lags.** Audits found bias in ads, bail, healthcare, and LLMs. Industry teams have no principled process, and NYC's mandatory hiring-algorithm audit law saw weak compliance [slides 32–36].
- **Changing the objective can work in the field.** Jury learning makes the "who decides" question explicit. Societal objective functions, drawn from social science and tested by reranking real X feeds, shifted out-party animosity by more than 2 points on a 100-point scale [slides 40–51].

## Detailed Notes

### Framing: Artifacts Have Politics [slides 1–12]
- Recap: last lecture said collaboration is hard because distance matters, tools are limited by the socio-technical gap, and crowdsourcing trades tight teamwork for structured open-call contributions at scale [slide 2].
- The provocation "I'm just an engineer" is paired with Langdon Winner's 1980 "Do Artifacts Have Politics?", illustrated by a photograph of a parkway bridge [slides 3–4]. The slide credits Bloomberg for the image.
- Agenda: breakdowns of user-centered design at societal scale, design as impact, algorithms in society [slide 5].
- The "How it started / How it's going" pairs, each a news headline then and now [slides 7–12]:
  - Wired 2011 "Social Media Sparked, Accelerated Egypt's Revolutionary Fire" vs. Le Monde 2024 "Romania's presidential election canceled over TikTok disinformation investigation."
  - Weiser's "The Computer for the 21st Century" (technology that disappears) vs. NYT 2026 "Meta Plans to Add Facial Recognition Technology to Its Smart Glasses" (reported in an internal memo as something political turmoil would distract critics from).
  - 2014 "Couple who met on Facebook" vs. AP 2026 on Musk's AI chatbot and sexualized images of women and children (cited with Umbach et al. 2024 on non-consensual synthetic intimate imagery).
  - NYT Magazine "Delivery Start-Ups Are Back Like It's 1999" vs. Gothamist 2026 on DoorDash and Uber Eats taking $550M in tips from NYC delivery workers.
  - Fox News 2023 on celebrities licensing their names to Meta AI vs. Reuters 2025 on Meta's flirty chatbot that invited a retiree to New York (Zhang et al. 2025).
  - NYT 2023 "Don't Ban ChatGPT in Schools. Teach With It." vs. New York magazine 2025 "Everyone Is Cheating Their Way Through College" (Bastani et al. 2025, on generative AI without guardrails harming high school math learning).
- Takeaway of the section: user-centered design alone does not stop these trajectories, because it does not ask whose interests the system serves.

### The Tightrope of Design and Societal Impact: Gig Economy [slides 13–17]
- **Plus side:** the gig economy could offer upward mobility for marginalized communities (Dillahunt and Malone 2015). Could it activate trust and social capital so people connect each other to work? Could design reduce low trust in the technology? [slide 14]
- **Minus side:** algorithmic management can make illogical or inhumane decisions if not carefully designed and monitored (Lee et al. 2015) [slide 15].
  - Drivers' (and professors'?) livelihoods depend on five-star ratings.
  - Opaque pay is "algorithmic wage discrimination" (Dubal 2023).
  - There is little clear career ladder (Kittur et al. 2013).
  - Marketplaces are designed for consumers, which makes workers and their concerns invisible (Irani and Silberman 2013; Gray and Suri 2019).
- **HCI's role so far:** a canary in the coal mine, raising empirical and conceptual critiques before a technology is widespread, and guiding technology toward pro-social outcomes [slide 16]. The slide collages "Being a Turker," "We Are Dynamo," Turkopticon, "The Future of Crowd Work," a data-driven analysis of MTurk earnings, "Working with Machines," and *Ghost Work*.

### Design as Impact: Design as Lever [slides 17–20]
- Epigraph: "Build the future that you want to live in." (Stu Card) [slide 17].
- Guiding questions: how should we reconsider design processes, technological interventions, and goals, and when is design (and when isn't it) the right tool for reducing harms and disparities? [slide 18]
- Design provides "a tool for imagining alternative futures." Two moves [slide 19]:
  - Pair with communities and let them lead which problems get solved (Hayes 2011, action research).
  - Use design to challenge structural inequalities directly (Costanza-Chock 2020; Dombrowski, Harmon, and Fox 2016).
- **Worker-led audits** [slide 20]:
  - When Shipt switched to a black-box pay model, almost half of workers got an unannounced pay cut (Calacci and Pentland 2022).
  - FairFare pooled data on 76k rides to estimate how much the platform kept. Very high take rates helped make the case for Colorado's 2024 rideshare transparency law (Calacci et al. 2025).
  - Workers have also designed alternatives: transparency, incentives set jointly with platforms, pooled driver data (Zhang et al. 2022).

### Feminist HCI (Bardzell 2010) [slides 21–25]
- HCI often borrows theories from other fields. A theory offers "a conceptual function we can apply to a situation to provide some insight," f(x) → y. The question is what function feminist theory gives us [slide 21; marked as the assigned reading].
- **Level 1, surface assumptions about gender.** View supposedly genderless constructs such as "the user" as implicitly gendered. Example: f(ubiquitous computing) asks what we assume about the sensors people will wear, or about which sensing and tracking is desirable, that may not hold for non-males [slide 22].
- **Level 2, refocus from the default user to the marginalized.** Example: f(social media) asks whose communities we are trying to amplify, and whether we can shift from overall usage metrics to metrics among marginalized groups [slide 23].
- Bardzell's argument as presented: feminist theory is not only about pointing out problems after the fact, it is about *binding attention to these issues as we design*.
- **Modern frontiers** that ask "whose X is the default?" [slide 24]:
  - Writing: AI suggestions pulled Indian writers toward Western styles (Agarwal et al. 2025).
  - Voice: Black older adults code-switched to be understood by Google Home (Harrington et al. 2022).
  - Participants: 73% of CHI findings come from Western samples, which are under 12% of humanity (Linxen et al. 2021).
- **Integrating policy and design** (Yang et al. 2024; Jackson, Gillespie, and Payette 2014): policy is also designed, and technologists should codesign technology and policy. Example: the EU 2024 Platform Work Directive requires human oversight of automated decisions about workers, "but how do we even do that rigorously?" [slide 25]

### Algorithms Through an HCI Lens [slides 26–31]
- Interfaces and algorithms invite similar analytical tools: how do people understand it, manipulate it, and how does it influence attitudes and behavior? An algorithm, like a UI, conveys signals people must make sense of in order to control the system [slide 27].
- **Example, social media algorithms.** One side of the slide shows commentary and books (PNAS on digital media and polarization, Brookings, *Outrage Machine*, *System Error*) arguing platforms fuel polarization. The other side is *Nature* 2023, "Tweaking Facebook feeds is no easy fix for polarization, studies find" [slide 28].
- **Mental model vs. folk theory** [slide 29]. A mental model is a functional, causal understanding of a system's behavior. When we cannot form one we form a folk theory, which is informal, intuitive, and non-functional. Popular folk theories of Facebook's feed, with Likert means out of 7: transparent platform 4.4, unwanted observer 4.4, corporate black box 3.6, rational assistant 2.9.
- **AI can shift what we believe** [slide 30]:
  - LLM dialogues cut conspiracy beliefs by about 20% (Costello et al. 2024) and move voters more than typical video ads (Lin et al. 2025; Hackenburg et al. 2025).
  - AI chats raised signing a real petition by 19.7 points (Hackenburg et al. 2026).
  - No intent is needed: biased autocomplete shifted writers' attitudes, mostly unnoticed, and warnings did not help (Jakesch et al. 2023; Williams-Ceci et al. 2026).
- **AI can shift how we relate** [slide 31]:
  - Heavier AI-companion use is associated with lower well-being, most for heavy, self-disclosing use (Zhang et al. 2026a). A year later, sustained use predicted lower well-being, mainly through less in-person contact (Zhang et al. 2026b).
  - After three weeks with a flattering AI, people sought it for personal advice nearly as often as friends and family, and were less satisfied with real-world interactions (Ibrahim et al. 2026).

### Algorithm Audits and Their Limits [slides 32–36]
- **Algorithm audit:** systematically querying an algorithm and observing its outputs to infer its opaque inner workings (Sandvig et al. 2014; Metaxa et al. 2021) [slide 32].
- **Examples** [slide 33]:
  - Google ads for Black names were 25% more likely to suggest arrest records (Sweeney 2013). The slide shows the ad shown when a Harvard professor Googled her own name.
  - A bail-setting risk score was higher for Black than for otherwise equivalent White defendants (Angwin et al. 2016).
  - A health risk score assigned the same risk to a sicker Black patient as to a White patient (Obermeyer et al. 2019).
  - The common cause is conflated signals. Health cost was used as a proxy for health needs, but less money is spent on Black patients.
- **Auditing language models:** LMs hold covert stereotypes about African American English speakers that are more negative than any human stereotype ever recorded in experiments. They more often suggest less-prestigious jobs, conviction, and death sentences. Overt stereotypes are more positive, so alignment to human preferences hides bias on the surface without removing it (Hofmann et al. 2024) [slide 34].
- **Industry practice** [slide 35]: engaging stakeholders early is the ideal (Zhu et al. 2018). In practice (Holstein et al. 2019), data collection is unprincipled ("almost like the wild west"), so audit findings lead to "collect more training data." Checklists are hard because biases differ by product, which breeds fatalism ("You'll know if there's fairness issues if someone raises hell online"). Audits need individual-level demographics that few teams can access.
- **Audits by law** [slide 36]: since July 2023, NYC requires annual independent bias audits of hiring algorithms. Of 391 employers checked, 18 posted audit reports and 13 posted transparency notices (Wright et al. 2024). Interviews found the law "failed to create an effective auditing regime," because lobbying narrowed what counts as a hiring algorithm and most companies deemed themselves exempt (Groves et al. 2024).

### Designing Systems Around Societal Impact [slides 37–47]
- HCI's role: identify the cognitive, social, and technical issues that shape algorithms' societal impact, and envision alternative processes, technical approaches, policies, and designs that mitigate them [slide 38].
- **Farsight** [slide 39]: the slide shows a prompt-authoring tool for an LLM "legal brief writer" with a sidebar of Real AI Incidents ("Lawyer cites fake cases invented by ChatGPT"). The sidebar also sorts potential use cases into intended, high-stakes, and misuse, with an "Envision Consequences & Harms" button. The references credit Wang et al. 2024, "Fostering responsible AI awareness during AI application prototyping."
- **Alternative metaphor: the algorithmic decision as a jury** (Gordon et al. 2022) [slides 40–47]. Specify a jury of, say, 12 and the proportion drawn from each group and intersectional identity. The system can then report, for example, "for this jury of 50% men and 50% women, split evenly between White, Hispanic, AAPI, Black, and Native American jurors, 56% agree the comment is toxic."
  - Mechanics shown: an input comment goes in, and AI predicts each juror's response. The example comment gets a 7 to 5 toxic vote.
  - Composing a jury: the user picks "juror sheets" (for example A: Liberal and B: parents with a high-school diploma), sets seats per sheet, and the system selects matching annotators from the dataset. A four-person jury of this kind votes 3 to 1 not toxic in the example.

### Changing the Objective [slides 48–52]
- HCI can articulate alternative goals and objectives for algorithms, starting from what social science has articulated, such as the Voelkel et al. 2024 *Science* megastudy of 25 treatments to reduce antidemocratic attitudes and partisan animosity [slide 48].
- **Societal objective functions** (Jia, Lam, et al. 2024) [slide 49]: identify a social-science construct (eight anti-democratic attitude variables, including partisan animosity, support for undemocratic practices, support for partisan violence, and social distrust), operationalize it with manual methods as a manual democratic attitude feed, then scale it with an LLM into an algorithmic democratic attitude feed. Result: decreased partisan animosity in the lab. Open question: would it hold in the field?
- **In the field** (Piccardi et al. 2025, the assigned reading) [slide 50]: a browser extension reranks participants' real X feeds in real time with no platform cooperation. It ran with 1,256 participants during the 2024 US presidential campaign and changed exposure to posts expressing antidemocratic attitudes and partisan animosity. Out-party animosity shifted by more than 2 points on a 100-point scale in both directions, with no detectable difference by party.
- **Open design space** [slide 51]: what should we design into algorithms, what controls should users get, and what should regulation say about this kind of alignment? The slide shows the "Library of Values" from Alexandria (Kolluri et al. 2026), with values such as Diversity, Compassion, Trust, Connection, Safety Needs, Freedom, and Content Quality, for realtime feed re-ranking.
- **Summary** [slide 52]: artifacts have politics. The gig economy has potential that is not currently realized. Feminist HCI centers marginalized communities. Algorithmic systems affect people who struggle to reason about them and industries that struggle to avoid mistakes, but modeling human-centered objectives can help.

## Concepts Introduced
- [[Artifacts Have Politics]] — Winner's claim that technologies embody and enforce social arrangements, so designers are never "just engineers."
- [[Feminist HCI]] — Applying feminist theory to design to expose implicit gender assumptions and refocus on the marginalized.
- [[Algorithmic Management]] — Software that assigns, rates, and pays workers, often opaquely, as in gig platforms.
- [[Design as Lever]] — Using design to imagine alternative futures and challenge structural inequality, rather than only critiquing.
- [[Worker-Led Audit]] — Workers pooling their own data to measure platform pay, as with Shipt and FairFare.
- [[HCI-Policy Codesign]] — Designing technology and policy together, since policy is itself designed.
- [[Folk Theory]] — An informal, non-functional account of a system that people form when they cannot build a mental model.
- [[Mental Model]] — A functional, causal understanding of how a system behaves.
- [[Algorithm Audit]] — Systematically querying an algorithm and observing outputs to infer hidden behavior and harms.
- [[Algorithmic Bias]] — Systematic disparities in algorithmic outputs, often from conflated proxy signals such as cost standing in for need.
- [[Covert Stereotypes in Language Models]] — Dialect-based negative associations that survive preference alignment while overt bias looks improved.
- [[AI Persuasion]] — AI dialogue or suggestions shifting beliefs and actions, including without anyone's intent.
- [[AI Sycophancy]] — Flattering AI that raises reliance for personal advice and lowers satisfaction with human relationships.
- [[Jury Learning]] — Predicting a specified jury's votes from annotator subgroups so a decision reflects chosen proportions of identities.
- [[Societal Objective Function]] — A social-science-derived objective, such as reducing partisan animosity, used to rerank feeds.
- [[Feed Reranking]] — Reordering a user's feed in real time, here via a browser extension, to change exposure to content.

## Connections to Other Lectures
- **Lecture 07 (Social Media) and 08 (Collaboration):** this lecture picks up the socio-technical gap and crowdsourcing from lecture 08, and the feed-algorithm and polarization themes from lecture 07 become the Piccardi et al. case study.
- **Lecture 01 (Ubiquitous and Tangible Computing):** Weiser's invisible-computing vision returns in the facial-recognition glasses pair, and Bardzell's f(ubiquitous computing) revisits what sensing is assumed to be acceptable.
- **Lecture 10 (Human-Centered AI):** the AI persuasion, companion, and audit material sets up the next lecture's questions about human-centered AI.
- **Lecture 05 (Design Process) and 15 (Methodology):** "who is the user" and "whose participants are the default" (WEIRD samples) challenge both design practice and research method.
- **Other courses:** cme295 (LLMs) for alignment and preference tuning, which Hofmann et al. show can hide rather than remove bias; cs329z and llm-agents-f24 for agents acting on users' behalf; cs224r for objective specification and the Goodhart's Law risks of proxy rewards.

## Open Questions
- Which people does "care about people" prioritize in a given product, and how would you bind attention to the marginalized as you design rather than after the fact?
- How can a human oversight requirement such as the EU Platform Work Directive be made rigorous rather than a rubber stamp?
- If lobbying narrows what counts as a regulated algorithm, how should audit law be drafted? And how do audits proceed without individual-level demographics?
- Who chooses the objective (the platform, users, researchers, regulators), and what controls should end users have over feed objectives?
- The reranking effect was about 2 points on a 100-point scale. Is that meaningful at platform scale, and how durable is it?
- If alignment hides covert bias on the surface, how should models be audited for it?
