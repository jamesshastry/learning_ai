---
type: Lecture Notes
title: "Teaching AI to Touch Atoms"
course: CS153 Frontier Systems
university: Stanford
lecture_id: "15"
video: https://youtube.com/watch?v=8cAQdELWYuo
tags: [periodic-labs, ai-for-science, autonomous-labs, materials-discovery, superconductors, semiconductors, active-learning, sample-efficiency]
timestamp: 2026-12-14T00:00:00Z
---

# Stanford CS153 Frontier Systems | Teaching AI to Touch Atoms

**Course:** CS153 Frontier Systems
**Video:** [YouTube](https://youtube.com/watch?v=8cAQdELWYuo)

## TL;DR
The two co-founders of Periodic Labs explain how they use AI to find new materials. Their models suggest materials, and robots and instruments in a lab make and test them. Then the results go back into training. Their biggest update in the first 11 months was simple: small, partly manual labs should come first, because fast contact with real experiments beats a year of computation alone. They focus on how atoms and electrons interact, and that work covers superconductors and semiconductors. They also say most of the hard work is plain work, such as mixing powders and working out what a sample actually is. They have not found a room-temperature superconductor, and they do not know if one is possible.

## Key Takeaways
1.  **Close the loop early:** The first plan was a year of computation, and then a large automatic lab. Small labs worked better, because real results guided the research and the choice of equipment.
2.  **AI must touch reality:** A model is good on the data and tasks it trained on. It will not think its way to a room-temperature superconductor after it reads a textbook, so experiments have to supply new data.
3.  **Plain steps decide progress:** Scientific progress is many plain steps joined together. Mixing powders, removing impurities, catching sample mix-ups, and reading diffraction patterns all matter.
4.  **Science is messy:** Math has one clear answer, but science gives mixed evidence from different instruments. A team should learn the shape of the problem before it picks one eval and climbs it.
5.  **Active learning fits the lab:** Bayesian optimization looks good in theory, but its uncertainty estimates break when a model does not generalize. Active learning works better here, because each day of experiments pushes into what the model does not know.
6.  **Samples are scarce:** A math model can try a thousand or a million rollouts. A physical lab cannot grow by a factor of 10 or 100 on a whim, so sample efficiency and model-based reinforcement learning matter a lot.
7.  **Discovery has three forms here:** A team can find a crystal structure no one has seen, a material with new properties, or a better recipe for making a known material.
8.  **The full loop is not solved yet:** The speakers track progress on the pieces. They say they have not seen a compelling end-to-end discovery loop yet, though they hope to soon.

## Detailed Notes

### Who They Are and What Changed in 11 Months [00:10-02:58]

*   **The guests:** The host introduces Liam Ferris and Doge Chub as the co-founders of Periodic Labs. Those spellings come from the automatic transcript, and it renders both names other ways later, so the spellings are not certain.
*   **Their backgrounds:** Liam helped set up the post-training team at OpenAI. He was there for the ChatGPT moment and helped shape its continuous post-training loop. His co-founder worked at DeepMind on a project the transcript renders as "genome," and that name is not clear either.
*   **The timing:** They say Periodic Labs started around June. It is May at the time of the talk, so the company is about 11 months old. The transcript does not give the year for either month.
*   **The first plan:** The founders knew a high-throughput autonomous lab would take time to build. They expected the first year to stay in computation alone, with designs for new materials. Then they would turn the big lab on and start doing science.
*   **What actually happened:** They built small labs that were partly manual and partly autonomous. Those labs directed the research program. They also showed what equipment belongs in the big lab, and they closed the feedback loop as fast as possible.
*   **The results so far:** The co-founder says the results are "crazier" than they expected. They can synthesize materials much better than before, and they have made much better computational progress too. The talk gives no numbers for either claim.

### The Lab and the Full Loop [03:01-05:43]

*   **The building:** The host describes a 40,000 square foot facility in Menlo Park, and the guests say the description is right. Half the team comes from machine learning at places like OpenAI and DeepMind. The other half is physicists and chemists from places like Stanford, MIT, and Caltech.
*   **The layout:** About half the space holds people from the two fields. The other half holds an automated facility with robots and AI systems.
*   **The [[Autonomous Discovery Loop]]:** An AI system from a pre-training, mid-training, and post-training pipeline predicts new materials. The target includes high-temperature superconductor candidates. Robots then synthesize the materials, often as powders. Machines check if the materials have the predicted properties, and that feedback goes back into training.
*   **The AI does more than predict:** Grand predictions about good superconductors are only part of the job. The AI also helps mix powders correctly and keep impurities out. It helps detect a sample mix-up and correct it before the mix-up harms the results.
*   **Local error correction:** The speakers do not judge the system only by one yes-or-no question about a new superconductor. They also ask how well it characterizes a material. That gives them many small places to find and fix errors.
*   **Materials have no labels:** A material does not come out of an oven with a label on it. One method shoots X-rays at it and reads the diffraction pattern. Those patterns can be hard to make sense of, so characterization is a system the team builds on purpose.

### Why Evals Come Later in Science [05:46-08:21]

*   **Advice from the prior lecture:** The host recalls a DeepMind speaker named Rob, whose surname is not clear in the transcript. Rob advised students to start with a specific eval and reach the state of the art on it.
*   **Science is different:** Science is messy, and it means decisions under uncertainty. Reasoning models made huge progress where answers are easy to verify, such as two plus two. Labs got very good at throwing computation at tasks with clear ground truth.
*   **Evidence does not line up neatly:** One instrument gives some evidence, and nearby experiments give other evidence. The team must decide what it all means and what to do next. So they learn the shape of the problem first, and they do not put blinders on and hill climb one eval.
*   **Why semiconductors matter:** The host asks if semiconductors became the domain, but the answer does not confirm one single eval. Semiconductors keep shrinking, and every new generation of logic and memory runs into materials engineering problems. AI companies want as many chips as they can get, so demand is very high.
*   **Computation is physical:** Periodic Labs understands atomistic physics deeply. The speakers want to model these bottlenecks and ease them. In their words, computation is physical, and they want to help speed it up.

### Atoms and Electrons, Not Everything [08:22-09:54]

*   **Shared physics:** Similar things govern superconductivity, semiconductor properties, and interfaces. That is why one team can work on both areas.
*   **A bet against magic generalization:** Their hypothesis is that AGI will not be a magical thing that generalizes to everything. If that is true, a team should pick a direction that really matters. They picked the interaction between atoms and electrons.
*   **Two forms of superconductivity:** One form comes from phonons and electrons interacting. They do not understand the other form yet. They think it relates to phonons, electrons, and maybe magnetic properties.
*   **Clear limits:** They do not make polymers in the lab. They do not expect this work to extend to polymers at the atomistic scale on its own.
*   **Learning still transfers:** Work on superconductors taught them a lot about synthesizability and how to synthesize materials better. Thermodynamics and atomistic interactions govern both areas. They also call Moore's law one of the most impressive things people have done, and they want to keep pushing on it.

### What a Superconductor Is [09:56-14:13]

*   **The right energy scale:** String theory and quarks do not affect daily life much. A few electron volts is the scale that governs chemistry, biology, batteries, and semiconductors. Quantum mechanics is what matters there, with ions and electrons interacting.
*   **Resistance becomes heat:** Current through a material meets resistance. Electrons collide with ions, and each scattering event loses some energy to heat. Data centers then have to get rid of that heat too.
*   **No firm loss number:** The host suggests that at least 50% of data center energy is wasted on materials bottlenecks. The guests do not accept that number. The transcript is not clear about the smaller figure the host tries next, so these notes do not use one.
*   **No resistivity at all:** Around 1910, people first liquefied helium. They found that some materials have no resistivity, so current flows through them without dissipation. The speakers call this one of the most amazing things we learned about physics.
*   **Old technology in use:** We still use very old superconductors and liquid helium. The speakers say we have not applied this technology to our lives enough.
*   **What it could enable:** Fusion energy, quantum computers, maglevs, communication, and lossless transmission all need superconductors to some extent. Better materials could also cut energy loss in chips by a lot.
*   **Wide use:** The ability to understand and engineer matter matters for every advanced industry. Semiconductors are one case, but aerospace, cars, and energy also count. Materials problems run through the whole semiconductor manufacturing stack.

### Onnes and Contact With Reality [14:14-16:45]

*   **The agent's name:** A researcher named the system Onnes. The transcript renders the name several ways and gives the letters O-N-E-S, so the exact spelling is not certain.
*   **Two reasons for the name:** Onnes ran the lab that liquefied helium and discovered superconductivity. He was also one of the first people to say research should happen at industrial scale. Around 1908 he hired professional engineers and technicians, which was strange for his time.
*   **Why that inspires them:** Science is very important, so it should run seriously and at industrial scale. They want a big sense of urgency too.
*   **Deeper than ChatGPT:** Liam says this system understands the physical world much more deeply than the system he worked on at OpenAI. Evals measure that through engineering new systems, predicting stability, and predicting what the lab made. Predicting how to synthesize a new material is a huge focus.
*   **Data sets the limit:** Models are good on the data and tasks they trained on. Without that data there is some generalization, but it is not infinite.
*   **Experiments are required:** You cannot read a textbook, shut it, and think your way to a new room-temperature superconductor. You have to make contact with reality and carry out experiments. Computational predictions and lab data give their systems the deeper understanding.
*   **Not a coding team:** They do not spend much time on improving coding. Other efforts keep improving that. Their effort goes toward constructing the physical world.

### Active Learning Beats Bayesian Optimization Here [16:48-19:51]

*   **The question:** A student asks how they combine different model types and optimization approaches. The transcript does not include the full question, so the host's short version is all we have.
*   **Physicists like [[Bayesian Optimization]] first:** It has more theory behind it, and it gives a sense of uncertainty. That makes it attractive to people who move from physics into machine learning.
*   **Uncertainty breaks first:** Every model trains on a subset of the universe, so every model has generalization problems. Uncertainty about uncertainty is even bigger than the error in a point prediction. In practice, they find Bayesian optimization is probably not that useful.
*   **[[Active Learning]] looks weak on fixed data:** A uniform train and test split of one academic dataset leaves active learning nothing to choose. People at Google tried it on ImageNet accuracy, and it never worked. That gives people the false impression that active learning does not work.
*   **Real systems need it:** A self-driving system is good at some things and not others. The team has to push into the weak parts on purpose. Science works the same way, because their models understand some of the science well and some of it not at all.
*   **How they use it daily:** Every day they run new experiments that the existing model predicted. Those samples count as active learning. The team pushes into what it does not know and expands generalization bit by bit.
*   **Standard tools still help:** On the language model side they use standard optimization techniques. A lot carries over, and they find those techniques effective.
*   **Anomalies are data:** They routinely make the thing they intended to make. Sometimes they find an anomaly instead, such as a peak that nothing accounts for. That unexplained peak then provides data for the next version of the system.

### The AI Scientist and What Counts as Discovery [19:53-21:42]

*   **An [[AI Scientist]] is an agent here:** It is a large language model that thinks and orchestrates tool calls. The tools may be standard tools, or they may be other neural networks the team trained. One neural network calls other neural networks.
*   **A new structure:** A crystal database in the talk holds about 250,000 crystals with a set of prototypes. The transcript is not clear about the database name. Very rarely, scientists find a crystal structure that no one has seen before.
*   **New properties:** The state of the art for superconductivity at ambient pressure is something like 133 Kelvin. A material at 160 Kelvin would count as a discovery. That second number is an example in the talk, not a result.
*   **A better recipe:** They also care about synthesis recipes. A known material still counts if they can make it more efficiently or with slightly better properties.
*   **The wider point:** Discovery means pushing the boundary of how people can organize the atoms around them. Materials science is the physics of the atoms we interact with, and it is hard to understand.

### Why They Believe in Materials [21:44-25:52]

*   **Marketing ran ahead of progress:** The host met many teams at a16z that tried to make AI useful in the physical world. The progress did not show up as much as the marketing suggested, and that frustrated him.
*   **Frontier models did poorly:** He later worked with an applied physics group on evals for condensed matter physics data. A draft paper benchmarked last year's frontier models, and they were terrible. An OpenAI contact then pointed him to the two founders.
*   **A fast start:** The time from their first meeting to a term sheet was four or five days. The host says everyone knew the opportunity was valuable. Somebody still had to go do it.
*   **Materials define ages:** People split history into the Stone Age, the Bronze Age, the Copper Age, and the Silicon Age. Materials are one bottleneck on what a civilization can build next.
*   **The founders' version:** Much of the world came from accidental discovery and trial and error. The digital world changes fast, but smarter systems about reality could pull a science fiction future forward. That leap into the physical world will not come from reading a textbook.

### Student Anxiety and a Short Golden Era [25:54-27:22]

*   **The worry:** Many students raise a hand about anxiety over their education and careers. Physicists next door asked what they are doing if AGI will do all physics.
*   **Few fields changed yet:** In his field, language models revolutionized force fields. Self-driving, translation, and coding look good too. There is still so much more to improve.
*   **Pick your own problem:** He used machine learning to design analog circuits as an undergraduate. Whatever a student cares about, language models probably have not revolutionized it yet. They will not do it by themselves.
*   **Golden eras are short:** Most impact happens during a golden era. That makes this a good time to be in the field, even though the era will not last long.

### Density Functional Theory, Force Fields, and Limits [27:25-29:01]

*   **Simulation tools have ranges:** [[Density Functional Theory]] is clearly good for ground state properties. The team finds it very good at predicting the formation enthalpy of the ground state.
*   **Where it fails:** They do not think density functional theory is good for band gaps or excited states. A tool that works well for one question does not answer every question.
*   **Catalysis is too messy:** Catalysis needs the atomistic structure, and we do not actually know what is going on. Atoms form steps, and one defect can make a difference that no model can capture. They have not modeled catalysis much, and it may need a more empirical direction.
*   **[[Machine-Learned Force Fields]] changed the field:** Machine learning really revolutionized force fields. The company has strong expertise in language models and in graph neural networks, and it has built new architectures.
*   **Still not everything:** Those force fields still cannot do everything. They cannot do catalysis. New architectures do not remove the need to test materials in a lab.

### The Chicken-and-Egg Problem and Sample Efficiency [29:03-31:33]

*   **Every scientist faces it:** The science we know, we understand well. The science we want to discover, we do not understand yet. So a team always has to iterate toward it, and active learning is how it iterates.
*   **Some datasets do help:** Meta open sourced the UMA dataset, with about 100 million density functional theory calculations. It works a bit like ImageNet, because a model trained on it helps with other tasks.
*   **No complete dataset will exist:** A comprehensive dataset for science would stop being science. It would be a textbook, and people would train on it and try to discover new science right away.
*   **No end to the field:** If you automate accountants, there is only so much accounting to do. If you can automate science, there is no end to it.
*   **Limited data can go far:** Their algorithms have quite high [[Sample Efficiency]]. They get going quickly in some chemical spaces with a relatively limited amount of data.
*   **Rollouts are expensive here:** Frontier labs can run a thousand or a million rollouts on a math question. Periodic Labs scales its lab up a lot, but it cannot raise experiments by a factor of 10 or 100 on a whim.
*   **The response:** The team works hard on sample efficiency, especially in reinforcement learning. [[Model-Based Reinforcement Learning]] is a big part of making better use of the data they have.

### Open Problems for AI and Science [31:35-36:34]

*   **Intentional synthesis:** Labs are good at making materials that people made before. They are fairly good at similar materials too. A completely new material is hard, and the work becomes trial and error.
*   **Why plain work matters:** Synthesis sounds boring, but it is how we build the things around us. Once people can make things on purpose, they can construct much better technology. Periodic Labs focuses on one kind of inorganic crystal space.
*   **The 2022 paper still applies:** A student asks about an active learning pipeline for discovering zero-Kelvin stable materials. The team still uses active learning and density functional theory.
*   **A bigger convex hull helps:** The transcript renders "hull" as "hole," but the technical term in context is the zero-Kelvin convex hull. A more densely sampled hull gives better synthesizability predictions. They use the biggest hull they can, with their own work and public work together.
*   **Noisy data:** The internet holds results that are correct and results that are not. A useful system would flag which pieces of evidence agree and which do not. Sample efficiency helps across many scientific domains too.
*   **Automated characterization:** Instruments give measurements that a person cannot read right away. A scientist spends a lot of time analyzing them. Giving a language model the tools that human scientists use leads to real progress on that analysis.
*   **Good hypotheses are the frontier:** Grading a math answer is easy, and checking if code compiles is easy. An interesting hypothesis is much harder to grade, so it stays a frontier problem.
*   **Knowledge that does not surface:** The knowledge often sits in the model weights, but the model does not use it at the right time. Ask about each skill directly and the model has it. It still does not combine information as well as a person would.
*   **Timestamp the universe:** Take all experimental and computational data known at time t. Then ask the system to predict future outcomes. The agent uses computational tools for that prediction, so the world model is not only in the weights.

### Staying Motivated, Barriers, and Missing Context [36:37-42:02]

*   **Not one big goal:** Their motivation does not hang on a room-temperature superconductor. They have not discovered one yet, and they do not know if it is physically possible. If it is possible, they will aim for it.
*   **Progress on the pieces:** The end-to-end discovery loop is incredibly difficult. They have not seen a compelling instance of it yet, and they hope to soon. Clear progress on the little pieces is what keeps the team excited.
*   **A positive use for the technology:** They feel a responsibility to lead language model technology toward something positive. This is one path, and there are many others.
*   **Barriers should fall:** Building the physical thing is the obvious difficulty today. Better AI and robotic systems should make new autonomous labs easier to build. The labs they build now may be among the hardest.
*   **Pick the domain wisely:** High-energy physics means particle accelerators, tens of billions of dollars, and thousands of people. Other physical areas iterate faster and need far less capital. A camera or a telescope may already put a student above a low bar.
*   **Finance is not the plan:** Asset prices are highly verifiable, since a system can predict a stock or a bond yield. Latency matters there. Periodic Labs is not going to pivot into finance.
*   **Real life has missing context:** Coding gives a model the whole codebase and the compiler. Experiments never record every aspect of what happened. Improving models under that uncertainty applies to physics, asset prices, and almost everything else.
