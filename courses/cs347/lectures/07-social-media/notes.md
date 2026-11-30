---
type: Lecture Notes
title: "Social Media"
course: CS 347 HCI Foundations & Frontiers
university: Stanford
lecture_id: "07"
slide_url: https://stanfordhci.github.io/cs347-fall-2026/assets/slides/07-social-media.pdf
tags: [social-computing, social-media, beyond-being-there, grudins-paradox, collaborative-filtering, cold-start, social-capital, moderation, polarization, hci]
timestamp: 2026-10-14T00:00:00Z
---

# Social Media

**Course:** CS 347 HCI Foundations & Frontiers
**Slides:** [PDF](https://stanfordhci.github.io/cs347-fall-2026/assets/slides/07-social-media.pdf)
**Source:** Slides only (no recording published)
**Readings:** Hollan & Stornetta, "Beyond Being There" (CHI 1992); Grudin, "Groupware and Social Dynamics: Eight Challenges for Developers" (CACM 1994)

## TL;DR
This lecture opens Unit 3 (Social Computing) and uses two 30-year-old readings to frame today's social web. Hollan and Stornetta argue that "being there" (copying face-to-face interaction) is the wrong design goal, and that designers should build experiences that could never exist offline. Grudin explains why social systems fail: the people who must contribute are often not the ones who benefit, and nobody wants to be the first user. The last third reviews empirical evidence on what social media does to well-being, communities, news exposure, and democracy. The recurring finding is that effects depend on how people use the system.

## Key Takeaways
- **"Being there" is the wrong goal.** The industry keeps chasing fidelity (Zoom with less lag, the metaverse, Google Beam). The slides argue that subtle cues can never be fully recreated, so designers should stop trying [slide 10].
- **Design for "beyond being there."** Aim at what face-to-face cannot do: crowdsourced fact-checking at scale, real-time translation, on-demand flash organizations, and collaborative filtering [slide 11].
- **Grudin's Paradox: effort and benefit are misaligned.** Platforms stall when the people who must do the work (e.g., employees writing API docs) differ from those who benefit (the manager) [slide 25].
- **Cold start is a tragedy of the commons.** A new social system is only valuable once enough others use it, so it is rarely in any single user's interest to join first. The "reality" curve on slide 24 shows a spike from one guilted friend and then a flat line.
- **Social science supplies the levers.** Uniqueness appeals, coordination costs, and moderation are tested with theory and methods from the social and behavioral sciences [slides 26-30].
- **Impact depends on use, not just on the platform.** Directed messages from strong ties raise well-being but one-click likes do not. Facebook use raises social capital, especially bridging capital [slides 34-35, 38].
- **Evidence on news and democracy is mixed.** Social media can broaden news diets while polarization and declining trust show up more in established democracies [slides 36-37].

## Detailed Notes

### Framing: what is social computing? [slides 1-7]
The deck opens with a recap of Unit 2 (Design). Schön's reflective practitioner means designers work in cycles of action and reflection. Design tools help by speeding up sketching, prototyping, and evaluation [slide 3]. Unit 3 covers social media, collaboration, and social computing in society [slide 4]. The slides define social computing as "computational systems that mediate our interactions with each other." This covers social media, collaboration tools, messaging apps, and tools used in, by, or on societies and institutions [slide 7]. The framing: "Old readings, new phenomena." Like Weiser's paper earlier in the course, these readings still shape how we think about the social web [slide 6].

### The fidelity goal and why it fails [slides 8-10]
A major design goal in online interaction has been to increase fidelity, meaning the richness of online social interactions, so they approach in-person interaction (attributed to Daft and Lengel 1986). Slide 9 collects examples:
- Google Beam: "Be there from anywhere."
- Zuckerberg's 2021 founder's letter: the defining quality of the metaverse is "a feeling of presence."
- Microsoft Teams Together mode: placing participants in a shared background.
- Apple Vision Pro Spatial Personas: feeling "gathered in the same physical space."
- A 2006 Fast Company piece, "Being There," about DreamWorks building its own videoconferencing system.

The slide contrasts "make Zoom have less lag and higher resolution" with "make Facebook the new metaverse," annotated "lost Meta $84B; pulled from VR."

Hollan and Stornetta's claim [slide 10]: we will never fully recreate the face-to-face experience. There are too many subtle cues, even with hypothetical future technology. Network lag, immersion and comfort problems, and the lack of shared physical context are cited. The conclusion on the slide is "So, stop trying."

### Beyond being there: the design principle [slides 11-19]
The alternative is to design for experiences that "could never have been created face-to-face." Two guiding questions: how could social media bring you closer in ways hangouts cannot, and how could online coordination tools make us better collaborators than in person [slide 11]? Each example is framed as a beyond-being-there move:
- **Crowdsourced fact-checking (Birdwatch, Wojcik et al. 2022).** Social media struggled to fact-check at scale. The idea is to let anyone attach corrections but show one only when people across viewpoints agree. The slide shows an X Community Note on a Princeton University post [slides 12-13]. The framing is to leverage scale.
- **Simultaneous translation.** Google Beam speech translation lets two people converse in different languages in real time [slide 14, Google 2025a].
- **Flash organizations (Valentine et al. 2017).** Teams normally have org structures that form slowly and ossify around subteam functions. Flash organizations assemble instant, on-demand organizations from online marketplaces [slide 15]. The worked example is an "EMS Trauma Report" app. The slides show a hierarchy of roles (Android development, UI design, front-end and back-end development, user testing, HIPAA, video, market research, marketing website, pitch deck, QA) and Gantt-style timelines of crowd work [slides 16-18].
- **The Prompt Camera (Pierce and Paulos 2014).** A counterfunctional camera that only lets you take a picture when it lights up. The slide pairs it with a Saturday Night Live BeReal sketch ("These days...") as a reminder that a deliberate limitation can become a product [slide 19].
- **Collaborative filtering.** The main technique behind what TikTok shows you is learning from many other people like you. The slide labels this a consequence of online platforms, since offline settings cannot learn these embeddings [slide 20].

### Collaborative filtering and GroupLens [slides 20-22]
GroupLens (Resnick et al. 1994) personalized and filtered Usenet by using one user's behavior to predict another's. The slides call it one of the most-cited HCI papers ever and the foundation of modern recommender systems (Netflix, online shopping). The idea is to find people similar to you and items similar to the one being predicted, then extrapolate. The slide's toy matrix has users James, Maneesh, and Michael rated over Stanford courses (CS 147, 247, 448B, 347, 278), with one missing cell to fill in. The lecture says this is what we now call "creating an embedding" [slide 22].

### Grudin's Paradox: why online communities fail [slides 23-25]
Slide 24 plots "good stuff" (users, happiness) over time. "The Vision" is an exponential curve. "The Reality" is a brief blip ("your friend, who you guilted into using the platform once") followed by a flat line. Many platforms, such as social media, workplace documentation wikis, and unevenly used messaging software, never cross the adoption hump. Grudin offers several reasons; the slides pick two that stuck:
1. **Disparity between who does the work and who benefits.** Example: API documentation, where the manager benefits and employees contribute. This is labelled Grudin's "paradox."
2. **Failure to reach critical mass, the "cold start."** It is a tragedy of the commons: it is rarely in a single user's best interest to use a new social computing system.

### How not to fail: theory and examples [slides 26-30]
The question touches fundamental unknowns in the social and behavioral sciences, so social computing borrows their theory and methods. Two framing questions: how do online interactions let us observe social behavior in new ways that extend offline theories, and how do they create new behaviors that need new theory [slide 26]? Three examples:
- **Encouraging contributions (Beenen et al. 2004).** The problem is social loafing ("why should I contribute if many others could?"). The hypothesis was that calling out uniqueness raises participation. In a MovieLens rating campaign, users told "As someone with fairly unusual tastes, you have been an especially valuable user" rated 18% more movies in the uniqueness condition [slide 28].
- **Growth equals conflict (Kittur, Suh, Pendleton, and Chi 2007).** As Wikipedia grows, the share of direct work on articles falls (the chart's edit proportion drifts from near 1.0 in 2001 to about 0.7 by 2006) while activity on coordination pages rises [slide 29].
- **Moderation and deplatforming.** Moderating or banning substantially cuts negative behavior in the short term on streaming channels (Seering et al. 2017). Reddit's ban of subreddits for anti-harassment violations succeeded. Accounts either left or migrated and drastically reduced their hate speech (Chandrasekharan et al. 2017) [slide 30].

### Social media's impact on us: well-being, jobs, communities [slides 31-35]
- **Early worry: the Internet Paradox (Kraut et al. 1998).** A longitudinal study of 169 people in 73 households during their first one to two years online found greater Internet use associated with declines in family communication and social circle size, and with increases in depression and loneliness, even though the Internet was used mostly for communication [slide 33].
- **Well-being.** Receiving targeted, composed communication from strong ties was associated with improved well-being. Viewing friends' wide-audience broadcasts and receiving one-click feedback (likes) were not (Burke and Kraut 2016) [slide 34].
- **Job hunts.** Most people are helped through one of their many weak ties, but a single stronger tie is significantly more valuable at the margin (Gee, Jones, and Burke 2017) [slide 34].
- **Communities (Ellison, Steinfield, and Lampe 2007).** The study measured Facebook use against social capital, the sense that we are there for others and they for us. Bridging capital spans groups or communities (e.g., another Stanford student met at an airport). Bonding capital is built between close friends and family. Facebook use increased social capital, especially bridging capital [slide 35].

### News diets and democracy [slides 36-37]
Three quotes are shown on slide 36. Scharkow et al. (2020) find strong evidence that social media foster more varied online news diets. Bakshy, Messing, and Adamic (2015) find that on Facebook's ranked News Feed, individuals' own choices limited exposure to cross-cutting content more than algorithmic ranking did. Gauthier et al. (2026) find that X's For You algorithm promotes conservative content and demotes posts by traditional media. A systematic review (Lorenz-Spreen et al. 2022) finds political participation and information consumption are likely beneficial and were often seen in autocracies and emerging democracies. Declining political trust, increasing populism, and growing polarization are likely detrimental and were more pronounced in established democracies [slide 37].

### Summary [slide 38]
The default is to replicate offline interaction; aim for beyond being there. Grudin's Paradox and cold start remain unsolved struggles. Effects on us depend on use: directed interactions help, liking does not, social capital rises, news diets broaden, and democracies struggle with polarization.

## Concepts Introduced
- [[Social Computing]] — computational systems that mediate interactions among people, from social media to institutions
- [[Beyond Being There]] — Hollan and Stornetta's principle: design experiences impossible face-to-face rather than imitating it
- [[Media Fidelity]] — the push to make online interaction richer and more like in-person contact
- [[Crowdsourced Fact-Checking]] — Birdwatch-style corrections shown only when people across viewpoints agree
- [[Flash Organizations]] — on-demand crowd teams structured like organizations (Valentine et al. 2017)
- [[Collaborative Filtering]] — predicting one user's preferences from similar users' behavior (GroupLens)
- [[Recommender Systems]] — platform ranking systems descended from collaborative filtering
- [[Grudin's Paradox]] — the people who must contribute are not the ones who benefit
- [[Cold Start Problem]] — a new social system lacks critical mass, so early joiners get little value
- [[Tragedy of the Commons]] — individual incentives not to adopt or contribute undermine a shared system
- [[Social Loafing]] — reduced contribution when many others could contribute
- [[Content Moderation and Deplatforming]] — banning or limiting content to reduce harmful behavior
- [[Social Capital]] — bridging and bonding sense of mutual support in a community
- [[Tie Strength]] — strong versus weak ties and their differing effects on well-being and jobs
- [[Counterfunctional Design]] — deliberately limiting a technology, as in the Prompt Camera

## Connections to Other Lectures
- **Lecture 01 (Ubiquitous and Tangible Computing):** the slides compare these readings to Weiser's, as old papers that still frame current technology.
- **Lectures 04-06 (Design Cognition, Process, Tools):** Unit 2 closes here. Evaluating social systems takes longer feedback loops than prototyping a single-user tool.
- **Lecture 08 (Collaboration):** continues Unit 3 and applies Beyond Being There and Grudin's challenges to groupware and coordination tools.
- **Lecture 09 (Societal Computing):** extends the news, democracy, and moderation evidence to institutions and governance.
- **Lecture 10 (Human-Centered AI):** recommender systems and feed algorithms are AI systems whose objectives shape user behavior.
- **Other courses:** cs224r and cme295 cover the learning and LLM machinery behind embeddings and ranking. cs329z (agents) is relevant to AI agents joining online social spaces.

## Open Questions
- If fidelity is the wrong goal, which beyond-being-there capabilities of AI (translation, summarization, agents) are worth building versus merely imitating presence?
- How can a new platform escape cold start when joining early is individually irrational?
- Birdwatch-style bridging needs cross-viewpoint agreement. How well does it hold up under coordinated manipulation or low-participation topics?
- Directed messages help and likes do not, yet platforms optimize for likes. What would a platform optimized for tie-strength-aware communication look like?
- The evidence on news diets is mixed (Scharkow, Bakshy, Gauthier). Which findings depend on the platform, the period, and the algorithm version?
