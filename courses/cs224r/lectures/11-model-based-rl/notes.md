---
type: Lecture Notes
title: "Model-Based RL"
course: CS224R Deep Reinforcement Learning
university: Stanford
lecture_id: "11"
video: https://youtube.com/watch?v=PvqyGnOirgA
slide_url: https://cs224r.stanford.edu/spring_2025/slides/11_cs224r_mbrl_2025.pdf
tags: [reinforcement-learning, model-based-rl, dynamics-models, planning, model-predictive-control, cross-entropy-method, ensembles, dexterous-manipulation]
timestamp: 2025-05-07T00:00:00Z
---

# Model-Based RL

**Course:** CS224R Deep Reinforcement Learning
**Video:** [YouTube](https://youtube.com/watch?v=PvqyGnOirgA)
**Slides:** [PDF](https://cs224r.stanford.edu/spring_2025/slides/11_cs224r_mbrl_2025.pdf)

Instructor: Chelsea Finn. The lecture opens with a one-slide recap of the course's algorithm families, then covers learning a dynamics model, planning with it (gradient-based and sampling-based), model predictive control, and a dexterous-hand case study. The second half of model-based RL (using the model to generate data for policy learning) was deferred to the next lecture, as time ran out.

## TL;DR

Model-based RL learns a predictive "simulator" $f_\theta(s_t, a_t) \approx s_{t+1}$ (plus a reward model if the reward is unknown) and then uses it to choose actions, either by backpropagating reward into actions or by sampling candidate action sequences and keeping the good ones (random shooting, cross-entropy method). The learned model is only accurate where the data covers, so the planning loop must iteratively collect new data, replan at every step (model predictive control), and hedge against model error (for example with ensembles). The payoff is large data efficiency and task-agnostic reuse of the model. The costs are test-time compute and a short planning horizon.

## Key Takeaways

- **A model replaces trial and error with imagination.** If you can predict $s_{t+1}$ and $r_t$ from $(s_t, a_t)$, you can evaluate action sequences without touching the real environment, and the same model can serve any reward or goal at test time.
- **Planning is a policy that is an optimization process, not a network.** With only a dynamics model and reward model stored, the "policy" re-solves $\arg\max_{a_t,\dots,a_{t+H}} \sum r$ at every state, which is why it is expensive at test time.
- **Gradient-based and sampling-based optimizers trade off differently.** Backprop scales to high dimensions but needs smooth landscapes and differentiable models. Sampling (random shooting, CEM) is parallel and gradient-free but degrades as the dimension (action dim times horizon) grows.
- **Distribution mismatch is the central failure mode.** A model trained on base-policy data is inaccurate elsewhere, and the optimizer actively seeks those inaccuracies. The fix is to add newly executed data and refit, iterating like RL.
- **Replanning (MPC) makes planning robust.** Executing only the first planned action and replanning from the observed state corrects for stochasticity and model errors. Warm-starting from the previous plan cuts compute.
- **Ensembles and iterative resampling matter in practice.** In the PDDM case study, ensembles, a large enough network, and CEM-style resampling were each necessary, and the method used about 5x less data than SAC or natural policy gradient.
- **Short horizons are the main limitation.** Planning only works for long-horizon tasks with dense rewards, unless a learned value function is added at the end of the horizon.

## Detailed Notes

### Recap of Algorithm Families [00:00–04:47]

A single slide organizes the course so far. **Online** means the policy is used to collect data. **Offline** means a fixed dataset and no further collection.
- **On-policy RL** only uses data from the current policy (REINFORCE, vanilla policy gradient).
- **Off-policy RL** reuses data from other policies. PPO and importance sampling reuse data from slightly older policies for multiple gradient steps. DQN and SAC use a replay buffer holding much older data.
- Colors by what is learned: policy only is policy gradient, policy plus critic is actor-critic (PPO is often called policy gradient but learns a value function, so the class calls it actor-critic), critic only is Q-learning (DQN).
- **Offline RL** either constrains the policy to actions in the data (AWR, AWAC, IQL) or does so implicitly via conservatism (CQL). Moving rightward in the diagram needs more online data, which is more expensive.
- **Imitation learning** has different assumptions: behavior cloning (offline) and DAgger (online, queries an expert). No reward needed, but you need good data and cannot outperform the data's average behavior.

Model-based RL can be layered on top of all of these classes.

### The Key Idea: Learn a Simulator [04:47–13:20]

Goals: how to learn a dynamics model, how to use it (planning, then data generation), and a case study with a 20+ degree-of-freedom hand.

The model predicts the future given actions. Depending on the domain:
- Robotics, driving: physics of directly observed state, or action-conditioned video prediction (Veo 2 and Sora were cited as examples of what generative video can look like).
- Finance: predicting the market and the effect of one's actions on it.
- Games: the rules. In chess you already know the dynamics, so no model is needed. Other players may be folded into the dynamics or modeled separately (multi-agent RL), for example by using a model of yourself.

**Notional algorithm:** (1) collect dataset $\mathcal{D}=\{(s,a,s')\}$ with a base policy $\pi_0(a|s)$, (2) fit a network $f_\theta(s,a)$ by minimizing an L2 loss $\sum \|f_\theta(s,a) - s'\|^2$, (3) run an RL method or planner inside the model.

**What goes wrong** (class discussion):
- Model inaccuracies get exploited and compound, similar to reward models and Q-functions, so the policy does not transfer to the real environment.
- **Data coverage matters a lot.** If $\pi_0$ visits only one corridor of a maze, the model is inaccurate elsewhere, so no policy can learn to reach those regions.
- Sora's block-stacking video changes colors and conjures blocks, an example of a "simulator" that is not faithful to what a robot can do.
- Model design is domain-dependent (inputs, architecture, training), and some domains are far easier to simulate than others.
- Even a good simulator does not make policy learning trivial. You still run RL or planning and must account for model error.

### Learning a Dynamics Model [13:20–20:00]

Three regimes, in decreasing order of prior knowledge:
1. **Known model**: use it directly.
2. **Mostly known**: keep the known structure and fit unknown parameters (table friction, car handling). Described as one of the nicer ways to inject domain knowledge into RL.
3. **Unknown (the usual case)**: learn from scratch with a neural network, because physics is only roughly known and objects, people, and other drivers vary.

For image observations there are two options: predict the whole future video (expensive; every pixel detail), or encode $s_t \to z_t$ and model $z_{t+1}$ in a lower-dimensional latent space. The latter saves compute by discarding irrelevant detail (exact road texture) but may lose information and requires a good representation. In both cases you typically also learn a **reward model**, so imagined futures yield rewards and not only states. The objective is either maximum likelihood of $p(s_{t+1}|s_t,a_t)$ or, for near-deterministic dynamics, minimizing $\|\hat s_{t+1} - s_{t+1}\|$.

### Planning by Backpropagating Through the Model [20:00–31:54]

Given a differentiable dynamics model and reward model, you can pass gradients from rewards into actions. Plan over a horizon $H$:

$$\hat a_{t:t+H} = \arg\max_{a_{t:t+H}} \sum_{t'=t}^{t+H} r(s_{t'}, a_{t'}), \quad s_{t'+1} = f_\theta(s_{t'}, a_{t'})$$

Algorithm:
1. Collect data with some policy.
2. Train the model $f_\theta$ (and reward $r_\psi$ if unknown) by minimizing prediction error. If reward is known (forward velocity, distance to goal), skip reward learning.
3. Optimize the action sequence: initialize $\hat a$ randomly, compute $\nabla_a \sum r$ by the chain rule ($\partial r/\partial s \cdot \partial s/\partial a$ through the unrolled model), and update $\hat a \leftarrow \hat a + \alpha \nabla_{a}\sum r$ (the slide says minus, which was a typo since we maximize).
4. Execute the planned actions, then return to step 3.

Notes from Q&A:
- Here backprop is with respect to **actions**, not network parameters. Actions are continuous in this setting.
- Stochastic models need reparameterization tricks for Gaussians, and something different for diffusion models. Only deterministic models were considered so far.
- This will exploit errors in both the dynamics and the reward model.
- The "policy" is in quotes because nothing is stored but model parameters. At every state you optimize forward. It is a mapping state to (sequence of) actions, but an iterative process and not a compact network.

### Sampling-Based (Zeroth-Order) Optimization and CEM [31:54–45:15]

Gradient descent picks an initial point, follows the local gradient, and stops when the slope is zero. **Sampling-based optimization** ignores gradients and evaluates many candidates.
- **Random sampling**: draw many samples in parallel and keep the best. This sometimes works better than expected.
- **Cross-entropy method (CEM)** (not the cross-entropy loss): sample from an initial distribution (for example uniform), rank samples by objective, take the top few ("elites"), fit a simple distribution (a Gaussian) to the elites, resample from it, and repeat. Return the best sample from the last iteration. It is a general optimizer for any objective.
- Sampling needs no gradients, so it works with discrete variables and non-differentiable rewards. Finite differences can also approximate gradients from nearby samples.

| | Gradient-based | Sampling-based |
|---|---|---|
| Scaling | Scales to very high dimensions, good when overparameterized | Poor in high dimensions; samples cannot cover the space |
| Landscape | Needs smooth, nice landscape | Works on rough or non-differentiable objectives |
| Parallelism | Inherently sequential | Easily parallel, often faster |
| Gradients | Required | Not required |

For neural networks, the pros of gradient descent heavily outweigh the cons, but for planning, the search space is $\dim(\text{action}) \times H$, which can be small enough for sampling.

Other Q&A: Test-time latency is a real issue since the state changes while you plan. One can start executing at $a_{t+k}$ if planning takes $k$ steps, but the state may have drifted, and handling this is an open problem. Typically people just make planning fast. Sampled actions can be out of distribution for the model (see data-collection fix below).

### Random Shooting, CEM Planning, and the Cliff Example [45:15–51:10]

With sampling, steps 1 and 2 are unchanged, and step 3 becomes:
- **Random shooting (version 1)**: sample many candidate action sequences from a fixed distribution, imagine each outcome and reward with the model, pick the best sequence, and execute it.
- **CEM (version 2)**: iteratively refine the sampling distribution toward high-reward sequences, which fixes the weakness that the initial distribution may be poor. Parallelized, it is fast and simple, but best for low-dimensional action spaces and short horizons.

**Example:** reward is elevation. Base-policy data suggests moving right increases elevation, so the planner goes right, which is fine until it falls off a cliff the data never covered. The fix is to **append executed data to the dataset and refit the model**. After the fall, the model learns that going further right yields very low reward, so the next plan climbs to the top and stops. This iterative collect, fit, plan loop starts to look like an RL algorithm.

### Open-Loop vs Closed-Loop and Model Predictive Control [51:10–1:00:50]

Executing the whole planned sequence $a_t,\dots,a_{t+H}$ without looking at intermediate states is **open loop**. It fails if the environment is stochastic or changes in ways the model did not predict. In **closed loop**, you still plan $H$ steps (later actions influence the value of the first one) but execute only $a_t$, observe $s_{t+1}$, and replan. This is **model predictive control (MPC)**, which is very common in robotics and simple control systems and is effective for legged robots planning a couple of seconds ahead.

- Replanning corrects for changing environments and **model errors**, so it is far more robust when the model is accurate in most but not all regions.
- **Warm start**: initialize the next plan as the previous plan minus its first action, plus a random last action. This saves optimization time and helps commit to the previous plan, which also mitigates oscillation between multiple modes. You can add noise or variance to the sampling distribution to avoid collapsing onto the old plan.
- Compute trade-off: replan every step, every $k$ steps, or use long horizons with infrequent replanning. With a better model you may replan less, and the final deployed planner can use different hyperparameters from the one used during learning.
- Model errors can encourage exploration, since the optimizer is drawn exactly to regions where the model is inaccurate, and executing there fixes the model.
- The algorithm is **off-policy**: any data works, and a broad data-collection policy gives a more accurate model in more places (assuming the model is expressive enough).

### Limitations and Extending to Long Horizons [1:00:50–1:06:34]

Pros: a good model is task-agnostic. At test time you can swap in "run forward", "walk backward", or "crouch" rewards with the same model. Cons: compute-intensive at test time, and short horizon only. Long-horizon problems are feasible only with dense or shaped rewards (for example forward velocity approximating an infinite-horizon walk), because both model accuracy and the action-sequence dimension degrade with horizon.

Two remedies for cost and horizon:
1. **Distill the planner into a policy**: store the planner's actions and train a network to match them. This makes inference a forward pass (fixes compute) but does not fix the horizon.
2. **Add a value function at the end of the horizon**: optimize $\sum_{t'=t}^{t+H} r(s_{t'},a_{t'}) + \hat V(s_{t+H+1})$. This combines planning with value-based RL, but requires learning both a model and a value function (many moving pieces). It is attractive when you have a good model, as in games where rollouts through the game model plus a value estimate give better action estimates than a Q-function alone.

The other remedy (using the model to generate data for a policy) was deferred to the next lecture.

### Case Study: Dexterous Manipulation with PDDM [1:06:58–1:13:12]

Described as still one of the most impressive five-fingered-hand results.
- **State**: hand pose (from hand sensors) plus object pose (from vision or motion-capture markers). **Action**: 24 joints. **Reward**: tracking a target object trajectory, with a penalty for dropping.
- **Model**: a neural network with two hidden layers of 500 units, trained as an **ensemble of three** with different initializations and minibatch orderings. One optimistic model is counterbalanced by others, so the planner does not exploit any single model's errors.
- **Planner**: modified CEM with a softer reward-weighted mean (instead of hard elites) and temporal smoothing of actions. Loop: collect 30 trajectories, update the model, plan with MPC.
- **Comparisons**: model-free SAC and natural policy gradient, and model-based baselines (a method the transcript renders as "MPPO", and a different planner called PETS), plus ablations without ensembles or without iterative resampling.
- **Results**: for the hard task (rotating Baoding balls), only the proposed method solves it, and plain random sampling does poorly because it cannot home in on good actions. On handwriting, SAC and NPG eventually do well but need about 500k timesteps versus roughly 100k for the model-based method. Ablations show the model must be large enough, the ensemble is needed, and there is a trade-off in planning horizon (too long is too high-dimensional). On a real hand, 90-degree turns reach about 100% success after about four hours of data, and 180-degree turns are harder but still strong. Data efficiency matters because the hardware is fragile.

## Notable Quotes

- "You can think of it as like how well can I model the distribution of $p(s_{t+1} \mid s_t, a_t)$." [19:28]
- "This is essentially becoming our policy, quote unquote... at every single state, we're actually going to be planning forward and thinking ahead." [29:22]
- "This is the technical name... random shooting because you're kind of shooting out different possible samples of what could happen in the future, imagining the future, evaluating the reward and then just picking the one shot that had the highest reward." [46:47]
- "It can also actually correct for model errors." [56:42]
- "Data efficiency is really important for fragile hardware." [1:12:24]

## Concepts Introduced

- [[Model-Based Reinforcement Learning]] — learn a dynamics (and reward) model, then use it to plan or generate data
- [[Dynamics Model]] — network predicting $s_{t+1}$ from $(s_t, a_t)$, trained by L2 or likelihood
- [[Latent Dynamics Model]] — predicting future latent codes $z_{t+1}$ instead of pixels to save compute
- [[Model-Based Planning]] — choosing action sequences by optimizing predicted reward over a horizon
- [[Backpropagation Through Dynamics]] — chain-rule gradients of summed reward with respect to actions through the model
- [[Sampling-Based Optimization]] — gradient-free (zeroth-order) search that scores sampled candidates
- [[Random Shooting]] — sample many action sequences once, execute the best
- [[Cross-Entropy Method]] — iteratively refit a Gaussian to elite samples and resample
- [[Open-Loop Control]] — executing a full plan without feedback from intermediate states
- [[Model Predictive Control]] — plan H steps, execute the first action, replan from the new state
- [[Warm-Starting Plans]] — initializing the next plan from the shifted previous plan
- [[Model Exploitation]] — optimizers seeking model or reward errors, producing plans that fail in reality
- [[Probabilistic Ensemble Dynamics]] — multiple models counterbalance one another's errors
- [[Planning with a Terminal Value Function]] — summing H predicted rewards plus a value estimate at the horizon end
- [[Policy Distillation]] — training a network to imitate a planner's actions to avoid test-time compute
- [[PDDM]] — ensemble plus modified CEM planner for dexterous manipulation

## Connections to Other Lectures

- **Lecture 02 (Imitation Learning)**: the same distribution-shift story, where data from one policy fails for another. DAgger's fix (aggregate on-policy data) mirrors adding executed data and refitting the model.
- **Lectures 05-06 (Off-Policy Actor-Critic, Q-Learning)**: Q-function exploitation of errors is the model-based analogue of exploiting model errors, and the value-at-horizon extension merges planning with Q/V learning.
- **Lecture 07 (Offline RL)**: model exploitation under limited coverage is the same concern that motivates conservatism.
- **Lecture 08 (Reward Learning)**: learned reward models are exploitable, and here they are composed with a learned dynamics model.
- **Lecture 12 (Multi-Task and Goal-Conditioned RL)**: next lecture finishes model-based RL (data generation) and notes that a task-agnostic model supports many rewards.
- **Lecture 17 (Robot Intelligence with RL)**: contrasts model-free sim-to-real training with learned models.
- **cs4756 (Cornell Robot Learning)**: MPC, shooting methods, and learned dynamics models overlap heavily.
- **cs329a**: test-time search with a learned model resembles the compute-for-quality trade-off here.

## Open Questions

- How should planning handle compute latency when the state changes while the optimizer runs? The instructor called this an open research problem.
- How can model-based methods scale to long-horizon, sparse-reward tasks where short-horizon planning fails?
- What is the right representation (pixels vs latent) for a dynamics model, and what information can safely be discarded?
- How should stochastic or multimodal dynamics (Gaussians, diffusion) be differentiated through for gradient-based planning?
- When is the extra machinery of model plus value function worth it compared with a plain Q-function?
