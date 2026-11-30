---
type: Lecture Notes
title: "Rewards in RL and Value Alignment (Emma Brunskill & Dan Webber)"
course: CS234 Reinforcement Learning
university: Stanford
lecture_id: "15"
video: https://youtube.com/watch?v=FOlPpjNbHjE
slide_url: https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture15post.pdf
tags: [reinforcement-learning, value-alignment, reward-specification, ethics, rlhf, monte-carlo-tree-search, alphazero, moral-theory, guest-lecture]
timestamp: 2024-05-22T00:00:00Z
---

# Rewards in RL and Value Alignment (Emma Brunskill & Dan Webber)

**Course:** CS234 Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=FOlPpjNbHjE)
**Slides:** [PDF](https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture15post.pdf)

## TL;DR
Emma Brunskill opens with a refresh poll on DPO/RLHF, then closes the Monte Carlo Tree Search / AlphaZero unit with a poll and two clarifications about how AlphaZero's search statistics and root action selection work. About 17 minutes in, guest speaker Dan Webber (a Stanford postdoc in philosophy, embedding ethics in CS courses) starts the course's last theme, where rewards come from and which ones we should want. He frames **value alignment** as "how do we design AI agents that do what we really want?" and shows that "what we really want" has at least four readings: what users *intend*, what they *prefer*, what is in their *best interests*, and what is *morally right*. Each reading carries its own technical problems (inferring intent, underdetermined preferences, no empirical access to the good) and its own philosophical ones (intentions, preferences and interests can diverge, and people disagree about the good and the right). The lecture ends with common-sense morality as a more predictable alignment target than any single moral theory.

## Key Takeaways
- **Specifying "what we want" is the reward-design problem in disguise.** The paperclip factory AI shows that "maximize paperclips" omits background assumptions (quality, labor law, cost, not destroying the world). Better instructions only help partway, and the speaker explicitly compares this to the difficulty of manually specifying reward functions.
- **Four readings of "do what we really want."** Align to intentions, to (revealed) preferences, to best interests, or to morality. They can come apart, and each fails differently: intentions follow incomplete information and imperfect rationality, preferences can diverge from welfare (smoking), best interests are not empirically measurable, and the user's interests are not the only ones that matter.
- **Preference inference is underdetermined.** Methods such as inverse RL and RLHF learn preferences from behavior or feedback, but finitely many observations are consistent with infinitely many reward functions. Rare situations such as emergencies are where we have the least data and where alignment matters most.
- **Autonomy pulls against paternalism.** Autonomy is itself part of a person's good, so even a system aligned to best interests should weigh stated intentions and preferences. In the news-chatbot case study, preference alignment risks echo chambers, while best-interest alignment risks paternalism and guessing wrong about a person's state.
- **Disagreement is deep but not total.** People (and philosophers) disagree about what is good for a person and what is right, yet agree that health, safety, liberty, knowledge and dignity are usually good for you, and that killing, stealing and lying are usually wrong. That agreement is what makes practical alignment targets possible.
- **Moral theories have surprising implications.** Consequentialism, prioritarianism, maximin, satisficing and deontology give different answers to the same dilemmas, and an agent that optimizes one literally (the organ-harvesting surgeon) may find edge-case consequences before we do. Aligning to common-sense morality gives more predictable behavior, at the price of being unsure where we are unsure.
- **MCTS/AlphaZero clarifications.** MCTS handles the state-branching factor by sampling but not the action-branching factor (UCT or a policy prior helps); AlphaZero uses one network with two heads; guided search at test time adds a large Elo gain; self-play is an implicit curriculum.

## Detailed Notes

### Refresh Poll: DPO and RLHF [00:00–03:26]
- Statements (T, T, F, T): DPO assumes human preferences follow a Bradley-Terry model; RLHF works with reward models learned from preferences or from people labeling rewards directly; pairwise preference rankings are *not* an efficient way to learn a board-game reward model; DPO and RLHF scale to extremely large policy networks.
- Why the third is false (student discussion plus instructor): in games the true reward is known (+1/-1 at the end), so there is no reason to ask humans to compare intermediate states, and such pairwise judgments of intermediate positions would be unreliable anyway.
- Course framing: last time was MCTS; today finishes it briefly and begins "where rewards come from, and how we make judgments about which rewards we might prefer". The next session is a quiz, and the theme continues after it.

### Follow-up on AlphaGo and Refresh Poll on MCTS [03:27–11:08]
- A documentary clip on AlphaGo is replayed as a reminder of why the result mattered. The instructor compares it to the IBM Watson Jeopardy moment (human-expert level exceeded by a computer) and notes DeepMind won against Lee Sedol.
- Poll answers (T, F, F, T, T):
  - **MCTS approximates a forward search tree: true.** It uses a dynamics model to *sample* a next state instead of enumerating all of them, which tames the state-branching factor.
  - **"MCTS tackles the action branching factor through sampling": false.** Plain MCTS does not address it. Upper Confidence Trees use a bandit to choose which action to expand, and with enormous branching AlphaZero adds a policy prior over actions.
  - **"AlphaZero uses two networks": false.** Original AlphaGo had separate policy and value networks, but AlphaZero has a single network with two output heads (policy and value).
  - **Guided search at test time helps a lot: true.** Even after training a policy/value network for many days on many TPUs, extra guided MCTS when playing gave a large Elo improvement (instructor recalls roughly 3,000 to 4,500-5,000, with the caveat that the numbers may be off).
  - **Self-play provides a form of curriculum: true.** The opponent is always exactly at the agent's own level, so reward is denser than against a much stronger or weaker opponent.

### Clarifications on AlphaZero's Search Statistics [11:09–16:43]
- Selecting a move in a single game: each tree node maintains an action value $Q(s,a)$ plus an exploration bonus proportional to the network's prior $P(s,a)$ divided by $1+N(s,a)$. The instructor corrects last lecture: the $s$ here denotes a *node* in the search tree, not a game state. The same board position reached via different paths would keep separate statistics (a simplicity choice that also simplifies storage).
- Final move at the root is sampled from a visit-count distribution with a temperature:
$$\pi(a\mid s_{root}) \propto N(s_{root},a)^{1/\tau}.$$
  - $\tau=1$: proportional to visit counts. $\tau=0.5$: proportional to squared counts. $\tau\to0$: winner-take-all (pick the most-visited action). Larger $\tau$ spreads probability and is more exploratory.
  - This depends only on visit counts, not on the value of the root.
- Mentioned extensions: MuZero (does not need the game rules), chess and other games, and work on hidden-information games such as poker. In Go there is full information and two players.
- Q&A: removing the rules (MuZero) still works well, though the agent still needs win/loss feedback. The instructor does not remember how much more data it needs, and notes architecture (e.g. convolutional nets) matters a lot, so comparisons are confounded.

### Introducing Dan Webber and the Paperclip Example [16:44–28:21]
- Introduction: Webber is a postdoc at Stanford HAI and the Center for Ethics in Society, embedding ethics into CS courses. He has a PhD in philosophy (Pittsburgh, moral theory), a BA in CS (Amherst), and some years as a software developer. He frames his goal as a window into how value is more complicated than it looks, not as RL expertise.
- **Paperclip AI** (Bostrom, 2016): an AI managing a factory with the final goal of maximizing paperclips converts first the Earth and then the observable universe into paperclips. Even a weaker system could pursue such a goal in surprising ways. Student answers: scheduling workers around the clock, making terrible-quality clips, ignoring electricity price and efficiency; the speaker adds recycling the plumbing and locking out humans who could interrupt.
- **Value alignment** defined: designing AI agents that do what we *really* want, where the real want is far more nuanced than what we say. Humans rely on background assumptions that are hard to formalize and easy to take for granted (a human manager would respect labor laws, make working clips, keep costs down).
- Better instructions help only partway (give a quality sample, maximize long-run profit), but each fix reveals another omission (treatment of workers). The speaker links this to the difficulty of manually specifying reward functions, and notes non-expert users are worse than this room at foreseeing such gaps.

### Reading 1: Align to Intentions [28:22–33:13]
- Value alignment as doing what the user really *intends*: Paperclip AI failed to derive the true intention (maximize production subject to many constraints) from an underspecified instruction.
- Solution would be systems that translate underspecified instructions into fully specified intentions. Gabriel (2020): this may require a complete model of human language and interaction, including culture, institutions and practices that give implied meaning. Class discussion on whether LLMs have made this easier: a student argues GPT-style models may omit aspects of the world model and leave loopholes, and the speaker agrees there is reason to doubt it catches all the nuance humans communicate.
- Philosophical problem: intentions do not always track what we really want (incomplete information, imperfect rationality). Example: I intend max paperclip output because I want return on investment, but the AI knows selling the factory returns more. Doing what I intend is not giving me what I really want.

### Reading 2: Align to Revealed Preferences [33:14–36:27]
- The agent is aligned if it does what the user *prefers* (I prefer it not destroy the world or lock workers in). The agent needs a way to learn preferences that differ from stated intentions.
- Approach: **revealed preferences** inferred from behavior or feedback, via inverse reinforcement learning or RLHF.
- Technical challenges: infinitely many preference/reward functions are consistent with finite observations; hard to infer preferences for unexpected situations such as emergencies, which arise rarely but are where alignment is most important.
- Philosophical problem: preferences can diverge from what is good for you (many people prefer to smoke; one might prefer maximum profit at all costs when time with family would be better).

### Reading 3: Align to Best Interests, Autonomy and Paternalism [36:28–52:42, with case study]
- Agent is aligned if it does what is in the user's objective best interests (the world being destroyed is objectively bad for me). Unlike intentions or revealed preferences, the good cannot be determined empirically: it is a philosophical question, not a scientific one, so better language modeling or more observation will not settle it.
- **Disagreement:** is the good a person's own pleasure or happiness, satisfaction of desires or preferences (some are satisfied only after death, so give no pleasure), or objective goods such as health, safety, knowledge and relationships even if not enjoyed or preferred?
- **Agreement:** health, safety, liberty, knowledge, social relationships, purpose, dignity and happiness are at least usually good for the person who has them, whichever theory is correct, so one need not settle the dispute to have a good sense of a user's interests.
- **Autonomy** (choosing how to live, even if not always optimally) is itself widely held to be good for a person. We want to avoid **paternalism**, choosing what we think best for someone instead of letting them choose. So even best-interest alignment should take intentions and preferences into account, since having them honored may be part of what is best.
- Partway recap: intend vs prefer vs best interest "can all come apart" and impose different technical and philosophical constraints.

### Case Study: LLM Chatbot Personalization [41:39–59:40]
- Setup: ChatGPT is fundamentally one chatbot for everyone, but providers like character.ai offer many user-designed personas (creative-writing helper, dating coach, partisan bots, etc.). Imagine building a personalizable news chatbot (many people already use search engines as primary news sources and are replacing them with LLMs). How would you personalize to *preferences* vs to *best interests*, and what are the pros and cons?
- Preference alignment: ask the user pairwise "this answer or that?" questions and optimize the news stream (a student proposes a preference-optimization approach). Danger raised: an **echo chamber** where users only see bias-confirming or mood-pleasing news.
- Best-interest alignment ideas from students: set a population-wide policy (best interest is hard to know per individual, so target the group); maintain a persistent user-state that an LLM is prompted to meta-reason about; prioritize high-quality, correct, varied-perspective news. Counterpoints: this is **paternalistic** and may be wrong (a user who just suffered a tragedy may not want news of mass death); and preferences are observable (clicks) while the user's psychic state is not.
- Speaker's synthesis: some aspects of best interest are easy to pin down (reliable sources, diverse opinions), so one can align partly to general human interests while leaving room for personal preferences. The goals are not mutually exclusive, and the weighting depends on context.

### Reading 4: Align to Morality and Moral Theory [59:41–1:09:42]
- What is missing so far: **people other than the user**. Paperclip AI is bad for everyone and for the workers, even if the user has no qualms about exploiting them. This reading emphasizes the "we" in "what we really want". Still, understanding what the *user* wants matters when it is morally acceptable.
- Philosophical problem: which things are morally right? Disagreement on lying to spare feelings, pirating copyrighted material, buying luxuries instead of donating, killing one to save five, a thousand, or a million.
- **Moral theories** systematize such answers:
  - *Consequentialism*: an act is right iff it produces the greatest net good (utilitarianism: greatest total happiness). Lying to spare feelings may be right if you can get away with it.
  - *Prioritarianism*: maximize a weighted sum of good, giving more weight to the worse off. The speaker's worked example weights each person's good on a log scale, which can change which distribution of goods wins.
  - *Maximin*: make things as good as possible for whoever ends up worst off, even at the cost of the least total good.
  - *Satisficing*: produce a sufficiently great (weighted) sum of good rather than the maximum.
  - *Deontology*: acts with good consequences can still be wrong if they break rules or rights (don't murder, steal, lie, break promises), though such rules might themselves be justified by consequences.
- Idea: align to the correct or best theory. Problem: philosophers disagree about the best theory, or whether there is one. Further, even a known-best theory might be bad to build in if users do not share those values (paternalism, and practical reasons: users may distrust or oppose the agent).

### Common-Sense Morality and Predictability [1:09:43–1:13:45]
- Idea 2: align to **common-sense (consensus) morality**, the moral ideas most people agree on, and try to make AI decide like a regular person rather than be morally perfect. This tends to be deontological and satisficing (follow the rules, respect rights, not required to do the best possible).
- Advantage: moral theories have **surprising implications**. A pure net-good maximizer acting as a surgeon with five patients needing organs might harvest the passing nurse's organs; a strict rule against lying has its own odd cases. An agent aligned to a particular theory may find these implications in practice before we do.
- Common-sense alignment behaves more predictably, but may be unpredictable in edge cases where common sense runs out (kill one to save a million?). Closing question: how bad would it be if AI were as unsure about hard moral cases as we are?
- Recap on the closing slide: value alignment means doing what we really intend, prefer, or what is in our interest, and definitely what is morally right, either in theory or by common-sense morality. Webber invites follow-up conversations about ethics.

## Notable Quotes
- "It's hard to solve this problem just by giving better instructions to AI agents." (Speaker, Dan Webber) [24:47]
- "What's objectively good for me is not something that can be determined empirically... This is a philosophical question, not a scientific one." (Dan Webber) [37:10]
- "We want to avoid choosing what we think is best for someone rather than letting them choose for themselves." (Dan Webber) [40:30]
- "Self-play provides a form of implicit curriculum learning because the agent is always essentially working with an opponent that's very similar to its level." (Instructor) [10:46]
- "How bad would it be if AI was as unsure about morally hard cases as we are?" (Dan Webber) [1:13:11]

## Concepts Introduced
- [[Value Alignment]] — designing AI agents that do what we really want, with several competing readings
- [[Paperclip Maximizer]] — Bostrom's example of a literal goal pursued destructively
- [[Intent Alignment]] — aligning to what users really intend, not what they literally say
- [[Revealed Preferences]] — preferences inferred from behavior or feedback, underdetermined by finite data
- [[Best-Interest Alignment]] — aligning to a user's objective good, which is not empirically measurable
- [[Autonomy and Paternalism]] — autonomy as part of a person's good, and the risk of choosing for them
- [[Moral Alignment]] — aligning agents to what is morally right, including people other than the user
- [[Moral Theories]] — consequentialism, prioritarianism, maximin, satisficing and deontology
- [[Common-Sense Morality]] — aligning to moral views most people share, for predictability
- [[Chatbot Personalization Case Study]] — news chatbot aligned to preferences vs best interests, echo-chamber and paternalism trade-offs
- [[Inverse Reinforcement Learning]] — recovering rewards from observed behavior
- [[RLHF]] — learning from human feedback, compatible with preferences or direct reward labels
- [[Monte Carlo Tree Search]] — forward search with sampled next states
- [[AlphaZero]] — single two-headed network plus guided MCTS
- [[Self-Play]] — training against oneself as an implicit curriculum
- [[Root Visit-Count Temperature]] — how AlphaZero picks the final move from visit counts

## Connections to Other Lectures
- **CS234 08-09:** preference-based reward learning, Bradley-Terry, RLHF and DPO are the refresh poll's subject and the "revealed preferences" tools Webber refers to.
- **CS234 14:** Monte Carlo Tree Search and AlphaZero, finished here with clarifications on node statistics and temperature.
- **CS234 16:** continues the alignment theme after the quiz (see its `Value Alignment` and `Autonomy and Paternalism` concepts).
- **cs224r 08-09:** reward learning, preference optimization, DPO and reward hacking give the technical versions of the specification and inference problems raised here.
- **cs4756:** inverse RL and learning from demonstrations address inferring objectives from behavior.
- **cme295 04:** RL with LLMs, where alignment to human preferences is done in practice.

## Open Questions
- If preferences are underdetermined by finite behavior, what extra assumptions or active queries make inferring them safe for rare emergency situations?
- Why might best interests be easier to determine for a large population than for one person, and does that justify population-level defaults?
- How should a system weigh the user's preferences against their interests, and whose moral views count when users disagree?
- Can an LLM translate underspecified instructions into the intended full specification reliably enough, and how would we measure alignment (a student raised the lack of a measure)?
- How acceptable is an AI that shares human uncertainty in hard moral edge cases?
