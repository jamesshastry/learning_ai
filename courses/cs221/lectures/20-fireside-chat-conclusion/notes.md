---
type: Lecture Notes
title: "Fireside Chat, Conclusion"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "20"
video: https://youtube.com/watch?v=5u5I5jvWR5k
tags: [fireside-chat, ai-outlook, career-advice, research-advice, academia-vs-industry, language-models, transparency, course-conclusion]
timestamp: 2025-12-03T00:00:00Z
---

# Fireside Chat, Conclusion

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=5u5I5jvWR5k)

## TL;DR
The final session is a moderated fireside chat with instructor Percy Liang, with questions submitted by students. A moderator (thanked as "Ken" at the end) runs it in three parts: background and AI outlook, the class and Stanford, and career, life and research advice. Percy covers how he got into AI through statistical language modeling (a hidden Markov model trained with maximum likelihood around 2005), why he thinks AI has "escaped the lab", and which capabilities are over- and under-hyped. He argues academia still has a role in long-horizon research and in work industry has no incentive to do (copyright, fair evaluation, transparency). He also argues that classical CS221 topics such as search and MDPs map onto test-time compute and RL for language models. His career advice is to optimize for growth and good collaborators, and to treat the ability to learn and adapt as the durable skill. There is no technical lecture material, so these notes record views and arguments rather than algorithms.

## Key Takeaways
- **The core recipe has not changed in twenty years.** Percy's first project (2005) was effectively training a language model, an HMM fit by maximum likelihood on about 100 million words instead of trillions. Seeing it cluster city names and days of the week unsupervised convinced him to pursue AI. What nobody foresaw was how far that idea would go (GPT-3 to GPT-5).
- **AI has become a global phenomenon, not just a research topic.** Conversations now include data, energy, compute, jobs and national policy, as in the previous lecture. Research still continues, with many open problems.
- **The next-token view is underappreciated, and reasoning traces are overhyped.** Percy says minimizing perplexity and predicting the next token well, including over very long contexts, is what makes models work, and that this shows up better in loss than on public leaderboards. He is skeptical of long, rambling thinking traces and notes we do not know whether they help by adding compute budget or by guiding reasoning.
- **Academia's role is long-term research plus what industry will not do.** Examples are memorization and copyright of language models, and unbiased evaluation. Labs face lawsuits and conflicts of interest, and academics have "no skin in the game".
- **Jobs shift from doing to deciding what to build.** Entry-level software roles as traditionally defined are shrinking. Percy compares this to calculators ending the market for mechanical arithmetic. He is not worried that people will lack jobs, but the work will change.
- **CS221 topics connect to modern LLMs.** Search corresponds to inference-time search and test-time compute. MDPs correspond to RL after pre-training. The executable-lecture format is meant to ground the abstractions in code.
- **Career advice: explore, prioritize growth and people.** A first job will not be the last, so pick where you learn most, with good people. Adaptation is the one skill that will not go away. Early honors and internships matter less than people fear.

## Detailed Notes

### Format and Percy's path into AI [00:00–05:41]
- The moderator sets up three sections (career/life/research advice; class/Stanford/misc; AI outlook). Percy says the session can go off script, and there are live audience questions.
- Percy did his undergrad at MIT and took the AI class there. He was more interested in theory and algorithms. He saw limits on how classical techniques could scale, for example writing NLP grammars by hand, which "didn't feel very satisfying".
- Machine learning and statistical language processing in the early 2000s combined interesting math with a scalable algorithmic approach. His first project in 2005 trained a hidden Markov model on text with maximum likelihood: "the same thing we do now, but with a different architecture and a different learning algorithm."
- The model clustered words automatically (city names, days of the week). He calls this an early emergent capability and the reason he pursued AI.
- Asked whether he expected language models to dominate: generative models trained on large data seemed useful even then, but nobody imagined that carrying the idea to its conclusion would give GPT-3 and GPT-5. The jump from word clusters to zero-shot performance on many tasks was major. Even OpenAI researchers who were convinced of the path did not know whether it would arrive in 2020, 2030 or 2050.

### AI outlook: from research topic to global phenomenon [05:41–10:46]
- The biggest shift in the last three years: AI used to be something researchers did (experiments, papers). Now people talk about it on the street, there are AI billboards on the 101, national policies are written about it, and the biggest companies call themselves AI companies. He compares this to the internet.
- Conversations have broadened to data, energy, compute, resources and jobs ("AI has kind of escaped the lab"). Research continues, but there is now an "off ramp from the research highway" that gives impact now.
- Public perception: shaped by science fiction (Terminator). It is cultural. The outlook is darker in the West and more optimistic in Asia. Things could go better or worse, but in directions different from a sentient agent that arrives and destroys.
- His framing is that AI is infrastructure that is already everywhere (recommendations on your phone), so its influence may be pervasive and hidden. "AI walks through the door" is good for movies but not an accurate picture.

### Under-hyped and over-hyped capabilities [10:46–13:40]
- Under-hyped (language models): they began as probability distributions over the next token given the previous ones, which are mathematical objects one can study. They have become input-to-output systems. Much visible capability comes from post-training (math, coding, financial documents), but pre-training's probabilistic foundation and perplexity minimization are what enable it.
- A good model should lower next-token loss as context grows, even to a million tokens. Percy argues this measure gets at underlying capability in a way public leaderboards do not.
- Over-hyped: thinking models and reasoning. The traces look like long, rambly, inefficient sequences that eventually reach the right answer. He jokes it might be "a scam to get you to generate more tokens". We do not know whether they act as more budget or as real guidance, and a trace can be wrong while the final answer is right.

### Role of academia and the future of work [13:40–23:40]
- Is AI solved? No. Academia has always been a small, forward-looking fraction of the world. About 10 to 20 years ago, pitching an ML algorithm for search at Google would get you shown the exit, because such methods were considered unreliable. Research is by definition "barely working".
- With scale, data and compute, the methods started working. Percy describes this as techniques that "graduated from school", not academia becoming irrelevant. Open problems remain: generalization and data efficiency.
- Academia can do blue-sky research. Students who only look at current transformer models may miss new opportunities.
- Academia also suits problems industry is not incentivized to study. His group studies copyright and how much memorized content can be extracted from language models. Labs avoid it because they are being sued. Evaluation is another example, since labs must push capabilities and show their models are good.
- Software jobs: the number of entry-level software engineers (as defined by the traditional skill set) is going down, as the previous lecture's slide showed. "You can't expect to just do business as usual." Instructors and the department are working out what education and work should look like, which is a joint problem.
- The analogy to calculators: arithmetic stopped being a job, but other things became possible once you can specify what you want and the AI writes it. A CEO is busy even though people underneath have deeper technical skills. The shift is "from doing to figuring out what to even do". Percy's example question: if a tool could build any app in five minutes, what would you build?
- Undervalued areas: AI is often equated with frontier chat models, but training a foundation model on lots of data is a general-purpose technology. It has worked on DNA sequences, and the same intuition could apply to climate data, time series, satellite imagery, the sciences, physical materials and neuroscience.

### Live questions: impact and the Turing test [23:40–26:40]
- Impact: Percy guesses AI is "technology of the century" and compares the general-purpose unlock to computing about 70 years ago.
- Turing test: on the first day of lecture he mentioned it as historically important. He now thinks it is a poor measure of progress, both for the imitation part and for using humans as the bar, since we want AI to be more reliable than humans.
- Static tests are gameable. His proposed alternative is an online metric: how many new scientific discoveries AI produces (curing cancer, a new light material, fusion). That cannot be gamed.

### Why CS221 was redesigned and how it connects to LLMs [26:40–34:25]
- The class was designed from scratch about 11 years ago as a technical course that did not naturally incorporate societal impact. This year added a homework and lectures on social impacts, which Percy calls a work in progress.
- The second change is the executable lecture format, which worked in his CS336 (language models from scratch). It removes ambiguity about the objects under discussion and links lectures to homework code. He admits "rough edges" the first time.
- Connecting classical topics to LLMs: search (states, actions, exploring possibilities) is what test-time compute is about. A trained model still needs an inference-time search over solutions, and hard problems (an IMO problem, scientific discovery, data science) need trial and error. MDPs correspond to pre-training a language model and then doing RL to learn a policy that gives good results.
- Why teach fundamentals: online resources are enough to get an ML engineering job. A Stanford education offers breadth and long-term thinking, with abstract ideas grounded in code.
- Next classes: CS221 is enough for CS229 and CS224N, and these can be taken in different orders. CS336 needs more experience and "grit" to build the whole stack from scratch.

### Research approach and getting involved [34:25–38:10, 56:40–58:08]
- Research is "taking bets". Good projects pair a vision with a concrete first step. His example is decentralized training, a peer-to-peer network where anyone could contribute compute to train a large foundation model. It would change power dynamics and AI policy, and the first step is a systems problem.
- Research taste: prefer problems where you do not know the answer, at the boundary of what could work. The value is information gain. A 5% improvement is forgotten in ten years without a generalizable lesson.
- Getting involved: official channels (a program that students can apply to) and unofficial ones. Research is open, so read people's papers, find one you like, and email the professor or student. The class final project can also start something bigger. There is no one-size-fits-all.
- On becoming a CA: do well, be proactive (Percy's PhD students get assigned rather than apply).

### Career advice [38:10–50:25]
- Options for a graduate include a big research lab, a startup, or grad school. Percy had no interest in startups when he graduated (Class of 2006, MIT) but has become more engaged recently. He likes a small group working closely on a mission.
- Framework for choosing: the first job will probably not be the last, so prioritize growth ("exploration rather than exploitation", in his RL analogy). Work with good people you enjoy, and choose where you will learn the most. A clear mission (for example solving energy) makes the choice easier.
- Pressure to rack up internships by sophomore year: many top researchers and CEOs took circuitous paths, including coming into AI from unrelated fields. Honors and names on a CV matter less than skills and learning.
- Skills going stale: "the ability to learn and adapt" never goes away. If a model can do your job, can you learn something new quickly?
- Evaluating people: tech screens and work trials, plus softer signals like grit and passion ("night and day"). Collaboration is important and under-trained, since evaluation is mostly individual.
- Bubble: "there is a bubble", but AI is real. He compares it to the 1999-2000 internet bubble, after which the internet was still transformative. Overpromising and underdelivering get cut out and the real work continues.
- Percy's own path: CS plus a math major, PhD in CS, now a professor. He was fascinated by physics but felt comfortable building things in software. He plays piano and had postdocs working on music foundation models, which joined two parts of his life.

### Transparency and ethics [51:38–56:00]
- Transparency has dropped over five years. OpenAI used to publish and release models, and now there is little information. Percy gives three reasons: competitive advantage (trade secrets), lawsuits (training on dubious internet data), and priority (it takes engineering effort to compile and approve disclosures while everyone races to build the best AI).
- The transparency index is meant to call this out and stimulate transparency. Some companies have moved over two years, but on areas like data there is no incentive, and regulation is probably needed.
- Getting end users to care: most do not think about how AI is made. Transparency gives them something to point to. He compares it to ethically grown or organic food and nutrition labels, which took organizational advocacy. Many users are unaware of human labor, wages, work conditions, compute and environmental strain.
- Closing [58:08]: Percy thanks the moderator, students and the teaching team.

## Notable Quotes
- "It's the same thing we do now, but with a different architecture and a different learning algorithm." (Percy Liang, on his 2005 language model) [03:44]
- "AI has kind of escaped the lab in some sense and is actually having real impact in the world in a very substantial way." (Percy Liang) [07:24]
- "There's a shift more towards from doing to actually figure out what to even do in the first place." (Percy Liang) [20:54]
- "One skill that will never go away is the ability to learn and adapt." (Percy Liang) [45:33]
- "Research is about taking bets." (Percy Liang) [34:52]

## Concepts Introduced
- [[Next-Token Prediction]] — the probabilistic foundation Percy says underlies modern language model capability
- [[Perplexity]] — loss as a function of context length, proposed as a better capability signal than leaderboards
- [[Maximum Likelihood Estimation]] — how both the 2005 HMM and today's models are trained
- [[Hidden Markov Model]] — the 2005-era language model that clustered words
- [[Emergent Abilities]] — unsupervised clusters of city names and weekdays as an early example
- [[Large Language Model]] — the paradigm that took over, with views on hype and limits
- [[Test-Time Compute]] — inference-time search over solutions, linked to search in CS221
- [[Markov Decision Process]] — mapped to RL after language model pre-training
- [[Exploration vs Exploitation]] — Percy's framing for early-career decisions
- [[Foundation Model Transparency]] — decline in disclosure by AI companies and the transparency index
- [[Academia vs Industry Research Roles]] — blue-sky work and work industry has no incentive to do
- [[Decentralized Training]] — peer-to-peer pooling of compute to train a foundation model
- [[Executable Lecture]] — code-walkthrough lecture format used in CS221 this year
- [[Turing Test]] — critique and the proposal to measure scientific discoveries instead

## Connections to Other Lectures
- **Lecture 01 (Course Overview):** Percy says he introduced the Turing test on day one and now argues it is not a good progress measure.
- **Lectures 05-06 (Search):** reinterpreted as inference-time search, that is, test-time compute for language models.
- **Lectures 07-09 (MDPs, RL, Policy Gradient):** linked to RL post-training of language models. See also cs224r.
- **Lecture 17 (Language Models):** the next-token and perplexity points build on it, as does his remark that pre-training and post-training were covered in an earlier lecture.
- **Lectures 18-19 (AI & Society, AI Supply Chains):** Percy refers back to Rishi Bommasani's lecture on data, energy, compute, jobs and entry-level software roles.
- **Other courses:** cs336 (building the language model stack from scratch, and the executable-lecture format), cme295 (transformers and LLMs), cs224r (deep RL).

## Open Questions
- Do reasoning traces help because they add compute budget or because they guide the model, and how should this be measured?
- Which benchmarks, such as loss over long contexts, track real capability better than public leaderboards?
- What should replace the traditional entry-level software skill set in CS education?
- What would a non-gameable test of AI progress look like beyond counting scientific discoveries?
- How much transparency can come from voluntary action versus regulation?
- Can decentralized training become practical, and how would it change AI policy and power dynamics?
