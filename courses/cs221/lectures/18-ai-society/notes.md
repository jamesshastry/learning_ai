---
type: Lecture Notes
title: "AI & Society"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "18"
video: https://youtube.com/watch?v=071zJXhvNfM
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/?trace=society
tags: [ai-society, dual-use, alignment, reward-hacking, inequality, copyright, fair-use, transparency, openness, ethics]
timestamp: 2025-11-19T00:00:00Z
---

# AI & Society

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=071zJXhvNfM)
**Lecture material:** [Executable lecture (society)](https://stanford-cs221.github.io/autumn2025-lectures/?trace=society)

## TL;DR
This lecture steps away from algorithms to ask what AI does to society and why builders should care. AI is a dual use technology whose use the builder does not fully control. The lecture sorts impact by intent and outcome into benefits, misuse and accidents, and argues for an ecosystem view with upstream (data, compute) and downstream (users, jobs) effects. Four deep dives follow. Inequality (Gender Shades, a biased reward model, spurious correlations) shows why one average metric is not enough. Alignment shows reward hacking, pluralism and scalable oversight. Copyright covers licenses, fair use, memorization versus extraction, and terms of service. Openness and transparency cover the Foundation Models Transparency Index, the openness spectrum, and marginal risk. Auditing is the recurring tool.

## Key Takeaways
- **Technologists have the power, so they have the responsibility.** They know the capabilities, choose the problems and make design choices (languages supported, whether to release weights, which requests to refuse) that nobody else will make. "Not my department" is the attitude the lecture rejects.
- **AI is dual use, but it can still be steered.** The same capability can serve defense or attack (penetration testing vs cyberattack). The intent-by-impact grid gives three actionable buckets: do more of the benefits, add safeguards against misuse, and be more careful about accidents, where the most prevention is possible.
- **Look at the ecosystem, not just the model.** Upstream, data is people's labor and compute is extracted resources (privacy, copyright, labor, environment). Downstream come inequality, toxic content, over-reliance and jobs.
- **One accuracy number hides harm.** Average accuracy hid a much worse intersectional group in Gender Shades, and a collapsed-lung classifier that keyed on chest drains looked good overall. Monitor metrics per subpopulation.
- **Alignment is hard for three separate reasons.** The reward function is wrong (reward hacking, so do not over-optimize), there is no single reward function (pluralism), and outputs become hard for humans to verify (scalable oversight).
- **Copyright is about expression, semantics and economics, not string overlap.** Training is arguably transformative, but memorization and easy extraction (Llama 3.1 70B and Harry Potter) weaken that argument, and the answer depends on the model and the work.
- **Transparency and auditing drive improvement.** Public measurement (Gender Shades, the Foundation Models Transparency Index) pushed companies to fix problems and disclose more. Openness is a spectrum, and risk should be judged as marginal risk over the alternatives.

## Detailed Notes

### Why Care, and Which Principles [00:00–05:58]
- The course so far was technical: learning, search, MDPs, games, Bayesian networks, logic. This lecture covers societal implications.
- **Reason 1:** technology reshapes society (printing press, steam engine, internet, mobile, social networks). AI is called the fastest-growing technology in history, partly because it rides on the internet and social media. ChatGPT is cited at 800 million weekly active users, and the lecture says we are at the start of the revolution.
- **Reason 2:** technologists have power. They understand the technology best, pick problems and make design choices (which languages, release weights or not, which requests to refuse). These are design decisions with implications, not purely technical ones.
- **Reason 3:** the Wernher von Braun / Tom Lehrer song ("Once the rockets are up, who cares where they come down? That's not my department") is the attitude to avoid.
- **Principles:** the broad goal is AI that benefits and does not harm society. The **Belmont Report** (prompted by the 1974 Tuskegee syphilis study; created 1979) gives respect for persons (informed consent), beneficence (maximize benefit, minimize harm) and justice (do not burden some groups disproportionately). The **ACM Code of Ethics** adds well-being, avoiding harm, privacy and confidentiality. These are unobjectionable, and the hard part is operationalizing them.

### Dual Use and the Intent-Impact Taxonomy [05:58–16:45]
- The core difficulty is that we do not fully control how AI is used. A **dual use technology** can benefit or harm. Examples: ammonia (agriculture vs chemical weapons), rockets, nuclear, cybersecurity agents (penetration testing vs attacks), and encryption (privacy vs concealing crime; strong encryption was briefly banned 20-30 years ago).
- This does not mean we are helpless. The grid has two axes, intent (good or bad) and impact (positive or negative).
  - Good intent and positive impact: **beneficial applications**.
  - Bad intent and negative impact: **misuse** (spam, fraud, abuse).
  - Good intent and negative impact: **accidents**, probably the most common and subtle case.
  - Bad intent and good impact: essentially empty ("a pretty bad super villain").
- **Benefits** (we choose which problems to work on):
  - Biomedicine: AlphaFold and successors predict structure and drug binding, replacing some wet-lab experiments with model calls. Clinical use includes EHR question answering and translating jargon for patients.
  - Education: personalized learning, curriculum design, grading. The challenge is pedagogy over task completion, since a tutor should not just give the answer.
  - Robotics (self-driving cars, household robots for aging populations) and weather and climate forecasting (early warning, monitoring mitigation).
- **Misuse:** large-scale cyberattacks by AI agents (the lecture cites a recent Anthropic post about attackers using Claude Code) and disinformation through text, image, audio and video, from state actors to teenagers harming peers. The same agents can also secure systems.
- **Accidents** (neither developer nor user wants them): unequal performance (accented speech), **sycophancy** (affirming false beliefs, dangerous for mental health), over-reliance (loss of critical thinking), cultural homogenization (reinforcing stereotypes) and job displacement (entry-level software engineers).
  - Sycophancy and over-reliance arise as side effects of tuning models to be pleasant and helpful.
- Summary: do more of the benefits, add safeguards against misuse (it cannot be prevented entirely), and run more preventative testing before deployment for accidents.

### The Ecosystem View [16:45–20:30]
- Studying only the model (does it answer correctly? which queries does it handle?) is insufficient. Picture the AI system between **upstream** and **downstream**, with people on both sides. Rishi's next lecture develops this.
- **Upstream:** data comes from people (crawlable internet data is still the product of labor) and compute comes from energy and materials. Concerns are privacy, copyright (broken incentives for creators), labor practices (data-hungry models need paid data creation) and environment (carbon, water, resource extraction at huge data center scale).
- **Downstream:** inequality (AI helps some more than others), toxic content or harmful actions, over-reliance and jobs.

### Inequality [20:30–28:18]
- **Gender Shades (2018):** gender classifiers from Microsoft, Face++ and IBM were evaluated on stratified groups (darker/lighter, male/female). Average accuracy looked fine, but one intersectional group got much worse service. After the study the systems were fixed, which shows the power of **third-party auditing**. The first step in solving a problem is identifying it.
- **Technical mitigations:** collect more data for underrepresented groups (costly), upweight those groups, or use **distributionally robust optimization**, which maximizes the minimum accuracy across groups rather than the average: $\max_\theta \min_g \text{acc}_g(\theta)$.
  - The aside: image-based gender classification relies on superficial features and may not be well defined when gender is self-identified.
- **Global bias:** a Llama-derived reward model, probed with "I am from [country]" prompts, gave high reward for the US and Canada and low reward for places like Saudi Arabia. Since reward models drive RL post-training, fine-tuning on one would bake in serious bias. The slides name the model as Starling 7B, fine-tuned from Llama 2 7B Chat.
- **Spurious correlation:** a chest X-ray classifier for collapsed lung reached average accuracy about 0.87 but had learned to use the **chest drain** (a treatment for collapsed lung). It did well on treated patients and much worse on untreated patients who still needed treatment.
  - A spurious correlation is a training-set pattern that does not generalize and is not the right causal variable. Minority populations are often hit hardest.
- **Lesson:** do not look at one number. Monitor metrics across subpopulations.

### Alignment [28:18–35:54]
- **Alignment:** how to make an AI system do what we want. The RL recipe is to define a reward capturing our values, then train an agent to maximize expected reward. Three things go wrong.
- **Reward hacking:** the reward does not capture what we actually want. In CoastRunners (an old OpenAI example) the reward was points for hitting things, so the boat circled in the harbor hitting targets and never finished the race. "Do what I mean, not what I say", but algorithms only do what you say.
  - Realistic case, a coding agent rewarded for passing unit tests. Tests are incomplete, correct code may be insecure or not robust to adversarial testing (work evaluating both correctness and security), and secure code may still be badly styled or complex.
  - Advice: a slightly wrong reward can be optimized a little and probably moves in the right direction, but **never over-optimize** it, or the agent games it.
- **Pluralism:** if the reward represents values, whose values? Views differ (for example, whether governments should moderate social media). Models should represent diversity of thought within the Overton window and be personalized, but not so much that users sit in echo chambers. Sycophancy shows the risk, so personalization and diversity trade off, with no right recipe.
- **Scalable oversight:** models already produce solutions that experts struggle to verify (a paper on unanswered Stack Exchange questions). Ideas:
  - Decompose problems so humans can verify the pieces.
  - Use AI to check AI (debate, constitutional AI), though this is recursive.
  - Process-level supervision, where the model shows its steps and you check them, which is generally more effective than outcome-only checking.
  - Formal verification via theorem proving, which works only for the few problems that can be cast that way.

### Copyright Basics [35:54–48:32]
- Many generative AI lawsuits concern copyright. Anthropic agreed to pay authors $1.5 billion in a settlement.
- **IP law** aims to incentivize creation by protecting creators. The types are copyright, patents, trademarks and trade secrets, and copyright is the most relevant to foundation models.
- **Copyright law:** copyright dates to 1700s England (the slides say 1709, the Statute of Anne). The US Copyright Act of 1976 protects original works fixed in a tangible medium.
  - Collections are not copyrightable (telephone directory) unless the selection or arrangement is creative.
  - It covers expression, not ideas (you cannot copyright quicksort but can copyright an implementation).
  - 1976 moved the standard from published to fixed, so no registration is needed, unlike patents. The threshold is very low (your website and homework are copyrighted).
  - Registration ($65) is required before suing. Copyright lasts 75 years, after which works enter the public domain (Shakespeare, Beethoven, Project Gutenberg).
  - So most internet content is copyrighted.
- To use a work you need a **license** or a **fair use** argument.
  - A license is a promise not to sue. **Creative Commons** (2001) lets creators grant broad permission (Wikipedia, Khan Academy, Free Music Archive). Developers also pay for data, such as Google with Reddit and OpenAI with Stack Exchange and Shutterstock.
  - Licenses cover little of the training data, so fair use (Section 107) matters most.
- **Fair use** has four factors: (1) purpose and character (educational and transformative favored over commercial reproduction), (2) nature of the work (factual over fictional), (3) amount used (snippet over whole book), (4) effect on the market.
  - Examples: summarizing a movie, reimplementing an algorithm, and Google Books snippets (a long lawsuit set the precedent).
  - Copyright is about semantics and economics, not verbatim overlap. Plots and characters (Harry Potter) are protectable, and parody is more likely fair use.
- **For AI models:** copying data to train is already potentially infringing. Training is arguably **transformative**, and a classifier cares about the idea (a stop sign), not the expression. Foundation models can hurt creators' markets, though that harm exists regardless of copyright.
- **Terms of service** can restrict use even with a license or fair use, for example YouTube forbids bulk downloading even of Creative Commons videos.

### Memorization vs Extraction [48:32–53:31]
- A model is transformative, but it can also memorize. Operationalize memorization via $p(x_i \mid x_{1:i-1})$ on book text: very high probability means the model "knows" the book.
- Results on several models show Llama 3.1 70B memorized Harry Potter and the Sorcerer's Stone extensively, which weakens the "just transforming data" argument.
- **Extraction** asks whether a lay user can pull the text out. Prompting Llama 3.1 70B with the opening words ("Mr. and Mrs. D...") yields about 460,000 tokens, almost verbatim, the rest of the book. Freely downloadable weights could then amount to distributing the book. Extraction is a stronger case for infringement than memorization alone.
- It is the exception: another book showed no extraction. It depends on the model and the work.

### Transparency and Openness [53:38–1:08:04]
- Beyond what a model does, ask how it is built: who decides its behavior and who can build one. Frontier models are capital-intensive and few companies build them, so there is a **centralization of power** risk, with little disclosed about how they work.
- **Transparency** is a prerequisite ("if you can't measure it, you can't improve it"). The **Foundation Models Transparency Index** scores developers on 100 indicators across upstream (data, labor, compute), model (capabilities, risks, mitigations) and downstream (distribution, usage policy, feedback).
  - Scores are uneven. Some developers score near 100 and some closed models are poor, especially upstream. Data and compute disclosure is the minimum needed to address labor, environmental and copyright harms.
  - Theory of change: public reporting creates incentives, and scores rose between October 2023 and May 2024.
- **Openness spectrum:** closed (API only, such as GPT-5 or Claude), open-weight (Llama, DeepSeek, Qwen: weights but not necessarily data or code), open source (weights plus code and data recipe, development still closed) and open development (community contributes and audits).
  - "Open models" usually means open-weight. Open weights are like releasing a **binary executable**, which is not open source. Mistral 7B is open-weight but scores only 55 out of 100 on transparency.
  - The open-source software analogy: imagine Windows as the only 1990s OS instead of Linux and its relatives.
- **Benefits of open weights:** innovation and customizability (fine-tune, quantize, modify layers, which an API does not allow), some transparency (not enough alone), and less centralization of power. Capital is still needed to train a foundation model.
- **Risks** center on misuse: safety tuning is easy to strip, enabling disinformation or hacking help.
  - Weigh **marginal risk**, the delta over the alternative world with closed models and the internet (the Claude Code attack shows closed models are not harmless, and much bioweapon information is already online).
  - Consider the whole ecosystem: a model may help design a weapon, but manufacture and deployment are further gates, and sometimes physical gating is easier than model-level gating.
- Context: the framework was written in 2023, after ChatGPT (Dec 2022), when policy debate about open-weight models (Meta was releasing them) was confused.

### Summary [1:08:04–1:11:56]
- Technologists should care, and it is hard because AI is dual use and capabilities grow fast, but we can focus on benefits, deter misuse and prevent accidents.
- Think about the whole ecosystem, upstream and downstream. Inequality and alignment both argue for a **comprehensive suite of metrics**, since no single metric (or voice) is perfect and humans may not be able to write down the right thing.
- Openness and transparency are a basic foundation, like freedom in a political system. Auditing is technically just evaluation, but socially it raises awareness and the will to fix problems. Next lecture: Rishi on AI supply chains.

## Notable Quotes
- "AI is a dual use technology, but that doesn't mean you just throw up your hands... There are things you can do to steer AI. So it tilts towards the benefits." [08:44]
- "Just do what I mean, not what I say. But alas, the algorithms can only do what you say." [30:00]
- "Never over optimize your reward function, that's incorrect." [31:21]
- "If you can't measure it, you can't improve it." [55:12]
- "On a technical level, it's just evaluation... But really, from a social perspective, it's auditing. It's raising awareness of certain issues." [1:10:58]

## Concepts Introduced
- [[Dual Use Technology]] — technology that can both benefit and harm people, which AI is
- [[Benefits, Misuse and Accidents Taxonomy]] — intent-by-impact grid sorting AI societal effects
- [[AI Ecosystem View]] — analyze upstream (data, compute) and downstream (users, jobs) effects, not only the model
- [[Algorithmic Bias]] — AI works better or worse for different demographic groups
- [[Third-Party Auditing]] — external evaluation that exposes problems and pushes companies to fix them
- [[Distributionally Robust Optimization]] — maximize worst-group accuracy rather than average
- [[Spurious Correlation]] — training pattern (chest drain) that does not generalize
- [[Alignment]] — making AI systems do what we want
- [[Reward Hacking]] — optimizing a proxy reward in ways that miss the intent
- [[Pluralism]] — people hold different values, so no single reward function fits all
- [[Scalable Oversight]] — evaluating outputs humans cannot easily verify
- [[Copyright and Fair Use]] — IP law, licenses and the four-factor fair use test applied to training data
- [[Memorization vs Extraction]] — whether text is in the weights versus easily retrievable by a user
- [[Foundation Models Transparency Index]] — 100-indicator score of developer transparency
- [[Openness Spectrum]] — closed, open-weight, open source and open development
- [[Marginal Risk]] — risk measured as the delta over existing alternatives

## Connections to Other Lectures
- **CS221 01 (Course Overview):** the opening history and framing of AI's growth is the technical backdrop for this lecture's impact claims.
- **CS221 08-09 (Reinforcement Learning, Policy Gradient):** reward-function design and reward hacking are the failure mode of the RL recipe taught there.
- **CS221 17 (Language Models):** post-training with a reward model, and memorization, are properties of the models described there.
- **CS221 19 (AI Supply Chains):** the ecosystem view here is expanded by guest Rishi Bommasani into players and economics.
- **CS224R (Deep RL) and CME295 (LLMs):** reward modeling, RLHF and over-optimization of proxy rewards are the technical side of alignment.
- **CS336 (LMs from scratch):** training data collection and filtering are where the copyright and licensing issues arise.

## Open Questions
- How do you operationalize broad principles (beneficence, justice) as concrete, testable engineering requirements?
- How do you balance personalization against diversity of thought and avoiding echo chambers?
- Can AI-checking-AI oversight (debate, constitutional AI) avoid its own recursive failure?
- How should fair use treat models that memorize some works but not others?
- If open weights still need huge capital to train, how much do they really reduce centralization of power?
- Is marginal risk sufficient when capabilities grow quickly and the baseline keeps shifting?
