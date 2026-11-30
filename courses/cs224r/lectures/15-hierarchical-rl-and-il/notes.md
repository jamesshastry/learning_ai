---
type: Lecture Notes
title: "Hierarchical RL and IL"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "15"
video: https://youtube.com/watch?v=iKWYLSVAtfM
slide_url: https://cs224r.stanford.edu/spring_2025/slides/15_cs224r_hierarchy_2025.pdf
tags: [hierarchical-rl, hierarchical-imitation-learning, long-horizon, subgoals, goal-conditioned, dagger, robotics, skill-discovery]
timestamp: 2025-05-21T00:00:00Z
---

# Hierarchical RL and IL

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=iKWYLSVAtfM)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/15_cs224r_hierarchy_2025.pdf)

## TL;DR
Multi-task and meta-RL train a policy to do many tasks. This lecture asks how to string behaviors together into one long-horizon task such as cooking a meal, fixing a training bug or driving to Yosemite. Long tasks visit many states, offer many chances to err, and offer many chances to get stuck. The proposed fix is a two-level hierarchy. A high-level policy $\pi_{HL}(g_t \mid o_t, \text{task})$ emits subgoals (also called skills, options or high-level actions). A low-level policy $\pi_{LL}(a_t \mid o_t, g_t)$ acts at the native control frequency to achieve them. The lecture covers three design choices: how to represent goals (language, images, states, GPS), how to supervise each level, and when to re-query the high level (fixed interval versus completion detection). It closes with example systems: language-subgoal imitation with DAgger on the high level (Yell At Your Robot, Hi Robot), image-subgoal imitation (SuSIE), and hierarchical RL with state or language subgoals and hindsight relabeling (HIRO-style, Language as an Abstraction), plus unsupervised skill discovery (DIAYN).

## Key Takeaways
- **Hierarchy decomposes a hard task into easy subtasks.** A high-level policy plans intermediate goals at a coarse timescale. A low-level goal-conditioned policy turns them into actions at a fast one (for example about 1 Hz versus 50 Hz). Hierarchies can have more than two levels.
- **The benefits are specific, so name them.** They are (1) extra supervision for subtasks (denser reward in RL, less subtask oscillation in IL), (2) knowledge sharing across similar subtasks in the multitask low-level policy, (3) structured exploration in goal space for RL, and (4) compute savings, because reasoning runs at a lower frequency. If you train both levels end-to-end through a latent goal, you just get a flat policy with an odd architecture.
- **Chain of thought is a one-policy alternative.** One policy first emits the subtask $g_t$ and then the action $a_t$. It keeps the supervision benefits but not the compute savings, and there is no conclusive empirical comparison with hierarchy yet.
- **Good goal representations are expressive, structured and at the right abstraction level.** The best choice is domain-specific: GPS waypoints for biking, language for cooking or booking trips, images for appearance-specific goals. Goals that are too low-level (exact velocities) or too high-level ("go to the quad") do not help.
- **The two levels must be trained with awareness of each other.** The low level should cover the states and goals the high level will actually command. The high level should learn to work around the low level's weaknesses. Training them fully separately leaves gaps where skills do not overlap, so adapt at least one to the other, ideally both jointly.
- **Re-querying every $n$ steps usually beats waiting for completion.** Completion detection is ideal in principle, but a wrong "not done" leaves the agent perpetually stuck, and it must also handle redoing past goals. Fixed-interval replanning is simple, and its errors are less fatal.
- **Large hierarchical robot systems are mostly imitation-based today.** DAgger on the high level (in language space) adapts it to low-level flaws. RL fine-tuning of such systems is an open research direction.

## Detailed Notes

### Motivation: Long-Horizon Tasks [00:00–04:30]
- Recap: multi-task IL/RL conditions a policy on a task descriptor $z_i$ or a goal state $s_g$, and meta-RL infers the task from few-shot experience. Today asks whether we can chain behaviors from multiple subtasks.
- Long-horizon examples: cook a meal (robot), fix an exploding-loss bug (LLM agent), drive to Yosemite, give feedback on a long report. Steps can be interdependent (order matters) or parallelizable.
- Why they are hard:
  1. Very many states are visited, so the policy must succeed on a much broader state distribution.
  2. Many opportunities to make mistakes that must be recovered from.
  3. Many opportunities to get stuck. A deterministic policy that errs in a state and returns to it repeats the same mistake forever.

### The Main Idea: High- and Low-Level Policies [04:30–12:15]
- Break "bake a cheesecake" into buy ingredients, go to the store, walk to the door, take a step, contract a muscle. Low-level tasks are easy to train, and a higher-level policy composes them.
- A multitask policy $\pi(a \mid s, g)$ becomes the low-level policy $\pi_{LL}(a_t \mid o_t, g_t)$. A new high-level policy $\pi_{HL}(g_t \mid o_t, g_{HL})$ outputs $g_t$. The high level can take its own task input so it can do several long-horizon tasks (Yosemite, Grand Canyon, LA).
- Frequencies differ: the low level runs at the native rate (about 20 Hz for a robot, token-by-token for an LLM). The high level goes at a coarser scale (a paragraph, completing "go to the store"). The slides' names for $g_t$ are subgoals, subtasks, skills, options and high-level actions.
- Rollout of the hierarchical policy:
  0. Observe $o_1$ at $t=1$.
  1. Plan goal $g_t \sim \pi_{HL}(\cdot \mid o_t, \text{prompt})$. The instructor frames this as planning the next step.
  2. Until a new goal is selected: execute $a_t \sim \pi_{LL}(\cdot \mid o_t, g_t)$, set $t \leftarrow t+1$ and observe $o_t$. Then return to step 1.
- More than two levels are possible: "go to store / buy / return" above motor control.

### Why Hierarchy Helps, and Is It Needed? [12:15–21:20]
- **Different supervision at each level.** The low level is rewarded for subtasks (find ingredients, preheat the oven). The high level is rewarded for the long task. This is intermediate supervision. A flat policy could get it through shaped rewards, but the multitask low level also **shares knowledge across similar subtasks** through the goal input.
- **RL-specific:** with only a final "cheesecake baked" reward the signal is sparse. The high level also structures exploration in goal space instead of raw action space.
- **IL-specific:** a policy imitating a long demo with no explicit notion of subtask (and no observation history) can oscillate between subtasks.
- **Practical:** a flat policy at 20 Hz would have to re-reason about the plan every step. The hierarchy runs that computation at lower frequency.
- Q&A: if the task needs parallel subtasks and the agent has one effector, the high level must pick an order. It learns whether the order matters, and picks arbitrarily if not.
- **Chain-of-thought alternative:** one policy outputs $(g_t, a_t)$ in sequence. It can benefit from the same supervision, but it still runs at full frequency (for example 50 Hz control) and may share less knowledge than separate low-level policies. The empirical comparison is an open question.

### Design Choice 1: Representing Goals [21:20–30:20]
- Think-pair-share on four tasks: cooking Italian dishes, biking to campus locations, drafting legal briefs, and planning and booking a one-week vacation. Student answers included GPS waypoints for biking (low-level reward is distance to the waypoint). For vacations they gave day-by-day or category-by-category subgoals, plus an initial research step to learn what the user wants.
- Candidate representations: natural language ("beat the eggs"), images ("make the bread look like this"), GPS or state coordinates, or multimodal mixes.
- Properties of a good representation:
  - **Expressive:** can communicate many low-level behaviors (language is very expressive).
  - **Structured:** similar behaviors have similar $g$. Arbitrary IDs ("subtask 1, 2") lack structure, while nearby GPS points imply similar actions.
  - **Appropriate abstraction level:** not "exact velocity for the next second", and not "go to the quad".
- Q&A on abstracting state: in practice both levels typically see the full observation. One can use an LLM to summarize state for the high level, but not much is lost by sharing.

### Design Choice 2: Supervising Each Level [25:50–38:45]
- Worked example: making pasta, with state sets such as "pot found", "water boiled", "pasta found", "pasta cooked".
- **End-to-end with a latent goal** (the goal is just activations) is equivalent to a flat policy architecture. Always ask where the benefit comes from (more supervision, structured exploration). This is good practice for any research: be honest about why a new idea might not help.
- **Low level** is trained to reach $g$ (not the original task), for example "find pot" is rewarded for reaching pot-found states. The **high level** is trained for the original long-horizon task.
- Chicken-and-egg: the low level should be trained for the distribution of states and goals the high level will command, but the high level does not exist yet. The high level should be trained against the real low level, but that does not exist either.
- Failure modes of separate training: a skill trained to find the pasta from the start state may not work from the stove after water boiling. Gaps arise where one skill's end states do not overlap with the next skill's start states. The overlap needs a buffer, otherwise the system is brittle, for example only working when standing exactly in front of the pot. The low level only needs to work on state-goal pairs the high level will command, and the high level can walk it through those states.
- The high level can choose among valid orders (get pasta while water boils may be more efficient).
- **Recipe:** train separately first, then adapt at least one policy to the other, ideally jointly, to optimize the full objective.
- LLMs often make good high-level policies (they can list the steps for cooking pasta). They still need adaptation to the low level's capabilities and to the scene. A text-only LLM may tell the robot to buy coffee at Starbucks when it is in front of a coffee machine.

### Design Choice 3: When to Move On [38:45–45:10]
- **Option 1: re-query when the low level completes $g_t$.** The low level also predicts done / not done (binary or progress), like a success classifier. This is the most compute-efficient if done well. The problems:
  - Hard to estimate completion.
  - It must also detect mistakes that require redoing past goals (if the object is dropped, the subgoal becomes "pick it up").
  - A wrong "not done" means the agent is perpetually stuck.
- **Option 2: fixed interval $n$** (for example the low level at 50 Hz and the high level every 50 steps). This is simple, but it wastes some compute. If $n$ is too long, there is delay between subgoals. With small $n$, more burden falls on the high level, which must predict accurately on more states, and compute goes up.
- Errors in option 1 (stuck forever) are more fatal than errors in option 2 (wrong action for $n$ steps). Most real systems use option 2. A hybrid (estimate progress but re-query after a timeout) is possible.

### Example Systems and Hierarchical Imitation with Language Subgoals [45:10–55:50]
- "Hierarchy is hot": Physical Intelligence $\pi_{0.5}$, NVIDIA GR00T N1, Figure Helix and Gemini Robotics all pair a high-level subgoal predictor with a low-level action model, and chain of thought in LLMs follows the same pattern.
- **Data:** long demonstrations (for example making trail mix) segmented into variable-length pieces, each with a language label. Labels are recorded while collecting ("I'm going to pick up the bag") or added post hoc with a labeling interface. At deployment the system re-queries at a fixed rate that is faster than the typical segment length.
- **Architecture (Yell At Your Robot, ALOHA workcell):** a high-level language policy maps RGB images to language. A low-level language-conditioned behavior cloning (LCBC) policy takes language, RGB and joint angles and outputs joint targets at 50 Hz. The high level runs at about 1 Hz (the instructor was unsure of the exact rate). The two levels may use different observations. Both are trained with IL.
- **DAgger on the high level, in language space:** freeze the low level. Run the whole system and a human types or speaks a language command that overrides the high-level prediction (for example "move the left arm left, go higher" instead of "move the scoop into the bag"). Control is then returned and gradient steps are taken on the corrected data. This adapts the high level to low-level deficiencies, so after fine-tuning the robot self-corrects. DAgger could also be applied to the low level.
- **Results:** hierarchical VLA beats a flat VLA (the instructor quotes about a 34 improvement in task progress, from a related Hi Robot paper) and improves instruction accuracy. High-level DAgger beats vanilla IL. Hierarchy enables long tasks (three objects into a Ziploc bag, "clean the bedroom" with pick up shirt, put shirt in basket, adjust pillow and so on).

### Hierarchical Imitation with Image Subgoals (SuSIE) [55:50–1:05:15]
- The high level outputs a **goal image**. In practice an image-editing (diffusion) model takes the current image and the task and generates the future image $o_{t+k}$. The low level is a goal-image-conditioned policy, like a multi-step inverse model $(o_t, o_{t+k}) \to a_t$. Both are trained by IL.
- **Benefits:** no language-segmented demos. The high level can train on unlabeled video, including human videos, which helps when robot data is sparse. The slides show a gain from adding human videos. Images may also generalize better to unseen objects with no known name.
- Examples: move the bowl to the top of the table, put toothpaste in the bowl (subgoals: hold above the bowl, lower the arm), open the drawer (gripper on handle, then move right). Subgoals sit about 10 s ahead while the task horizon is about a minute.
- Pretraining of the image editor helps. Videos with a single task caption are most useful, and random YouTube video helps less.
- Q&A: language is popular, but sketches and traces are also possible representations, provided the low level is trained for them. If the high level outputs wrong language the system suffers, but the low level can fall back on state-driven default behavior (a held pasta pot is still poured).
- Chain-of-thought variants output subgoal images, subtasks, bounding boxes or waypoints and then actions. Large-scale systems still mostly use IL, and RL fine-tuning of them is open and important, since performance on held-out objects is not yet reliable.

### Hierarchical RL and Skill Discovery [1:05:15–1:09:30]
- The instructor is less excited about existing hierarchical RL examples and sees RL on top of hierarchical IL initialization as a promising direction.
- **State goals (Nachum et al., NeurIPS '18):** the low level is goal-conditioned with a goal-reaching reward, and the high level outputs goal states as its actions. **Hindsight relabeling** is applied to high-level actions and training is off-policy. Tasks include an ant that must push a block, or build a bridge over a crevasse.
- **Language goals (Jiang et al., NeurIPS '19):** a language-conditioned low level with hindsight language relabeling, and a high level that outputs language. Tasks are simple object-arrangement puzzles.
- **Unsupervised skill discovery (DIAYN, Eysenbach et al., ICLR 2019):** learn diverse skills (a half-cheetah that backs up, walks, flips) with no reward, which could then be sequenced. This is active but hard to scale to large state spaces.
- Next lecture: RL for robotics with autonomy, then the sim2real guest lecture by Ashish Kumar.

## Notable Quotes
- "If we can break up a really long task into smaller parts then we might be able to better address the problem." [06:47]
- "It's important to think about where the benefits are coming from, whether it's coming from additional supervision, whether it's coming from structured exploration." [29:27]
- "You need to make sure that there's at least some overlap in the states from one skill to the next. And ideally that overlap has some buffer." [34:53]
- "Generally between these two things, these errors are more fatal." [44:21]
- "Language is actually particularly popular as an intermediate representation but there's lots of other representations you could use." [01:03:55]

## Concepts Introduced
- [[hierarchical_reinforcement_learning]] — a high-level policy sets subgoals for a low-level policy to execute
- [[High-Level Policy]] — the coarse-timescale policy that outputs subgoals and is trained on the long-horizon task
- [[Low-Level Policy]] — the fast, goal-conditioned policy trained to reach whatever subgoal it is given
- [[Subgoal]] — an intermediate goal, also called skill, option, subtask or high-level action
- [[Long-Horizon Task]] — a task of many sequential subtasks, hard because of state diversity, mistakes and getting stuck
- [[Goal Representation]] — language, image, state or GPS encodings, judged on expressiveness, structure and abstraction
- [[Subgoal Re-Query Strategy]] — fixed-interval replanning versus completion-triggered replanning
- [[Hierarchical Imitation Learning]] — training both levels from segmented demos with language labels or from subgoal images
- [[High-Level DAgger]] — human language corrections override the high level, then it is fine-tuned with the low level frozen
- [[Subgoal Image Generation]] — an image-editing diffusion model proposes goal images for a goal-image-conditioned low level
- [[Chain-of-Thought Policy]] — a single policy emits the subgoal before the action, as an alternative to separate policies
- [[Hindsight Relabeling]] — relabel goals (states or language) with what was achieved, including for high-level actions
- [[unsupervised_skill_discovery]] — learning diverse skills without reward (DIAYN)
- [[Skill Overlap and Gaps]] — separately trained skills need overlapping state coverage to chain without brittleness

## Connections to Other Lectures
- **CS224R 12 (Multi-Task and Goal-Conditioned RL):** the low-level policy is a goal-conditioned policy, and hindsight relabeling comes from there.
- **CS224R 13 (Meta-RL) and 14 (Exploration):** the hierarchy gives structured exploration in subgoal space and a different answer to sparse rewards.
- **CS224R 02 (Imitation Learning):** DAgger is the tool used to fix the high level against distribution shift.
- **CS224R 08 (Reward Learning):** the learned done / progress signal is a success classifier.
- **CS224R 10 (RL for LLMs: Reasoning):** chain of thought as an implicit hierarchy, and LLMs as high-level planners.
- **CS224R 16-17:** RL for robots (autonomy) and sim-to-real, which use the same robot-learning context.
- **cs4756 (Cornell Robot Learning):** overlaps on hierarchical IL, DAgger and goal-conditioned policies.
- **cme295 lecture 04 and cs336 lectures 15-16:** LLM RL, relevant to the open question of fine-tuning hierarchical systems with RL.

## Open Questions
- Does an explicit hierarchy beat a chain-of-thought flat policy once compute cost and data are controlled for?
- What is the best recipe to fine-tune large hierarchical robot models with RL, so that reliability on held-out objects rises?
- How can the right level of abstraction for subgoals be found automatically instead of by domain-specific design?
- Can skills be discovered without supervision at the scale of large state spaces, and then sequenced?
- How should re-query timing combine progress estimation with timeouts, and how can recovery be handled when past subgoals must be redone?
