---
type: Lecture Notes
title: "Reinforcement Learning Foundations for Agents"
course: cmu-agents-f26 11-768 AI Agents
university: Carnegie Mellon University
lecture_id: "09"
video: https://youtube.com/watch?v=paAcPaaYZGM
tags: [reinforcement-learning, policy-gradient, reinforce, grpo, advantage]
timestamp: 2026-09-27T00:00:00Z
---

# Reinforcement Learning Foundations for Agents

**Course:** 11-768: AI Agents

**Video:** [YouTube](https://youtube.com/watch?v=paAcPaaYZGM)

## TL;DR

Daniel Fried derives policy-gradient learning for agents from a simple interactive number-search task. Reinforcement learning addresses SFT's objective mismatch, inability to use bad data, and exposure bias by sampling from the current policy and weighting its actions by reward; baselines, advantages, reward-to-go, and group-relative estimates make that gradient less noisy and more useful.

## Key Takeaways

1. SFT maximizes demonstrated action likelihood, while RL maximizes expected task reward; those objectives are related but not equivalent.
2. On-policy rollouts expose the model to its own mistakes and allow both successful and unsuccessful trajectories to influence learning.
3. REINFORCE reduces policy-gradient learning to familiar token log-probability gradients scaled by trajectory reward.
4. Subtracting an action-independent baseline leaves the expected gradient unchanged while reducing variance; the result is an advantage estimate.
5. GRPO estimates relative advantages from groups of rollouts without a separate critic, but equal-reward groups contribute no learning signal.

## Detailed Notes

### Why move beyond demonstrations [00:00-16:59]

The running environment hides a number from 1–16 and gives the agent four guesses with higher/lower observations. SFT copies demonstrated actions, even when demonstrations are suboptimal, and trains only on expert states. It therefore has task-objective mismatch, cannot naturally learn what to avoid from failures, and suffers exposure bias when deployment reaches states absent from demonstrations. RL instead samples the current policy, evaluates complete trajectories, and updates parameters to increase expected reward.

### Trajectories and expected return [17:00-27:59]

A trajectory contains the prompt, actions, observations, and optional intermediate rewards. The agent conditions only on observable history, not hidden environment state. Its trajectory probability factors into policy action probabilities and environment transition probabilities. The objective is

`J(θ) = E_{τ ~ pθ(·|x)}[R(τ)]`,

the expected reward of trajectories sampled from the current policy. Reinforced self-training (ReST) approximates improvement by sampling, filtering for high reward, and applying the standard SFT loss to retained trajectories.

### Deriving REINFORCE [28:00-45:07]

Sampling and environment transitions are not differentiable, but the log-derivative identity converts the expected-reward derivative into

`∇θJ = E[R(τ) ∇θ log pθ(τ|x)]`.

Environment probabilities do not depend on model parameters, so the remaining log probability is the sum of the policy's action-token log probabilities. Implementation therefore resembles masked SFT with a scalar trajectory weight. The on-policy loop repeatedly collects trajectories, evaluates rewards, forms the weighted loss, updates the policy, and collects again from the new policy.

### Baselines and advantages [45:08-01:03:59]

Raw rewards produce high-variance gradients and ignore whether an outcome was better than expected for a particular state or task. Subtracting a baseline that does not depend on the sampled action preserves the estimator's expectation. The advantage `Aπ(h,a) = Qπ(h,a) − Vπ(h)` measures relative quality. A simple bandit demonstrates that a good baseline narrows noisy sample gradients without changing their mean. Intermediate rewards can use reward-to-go so early irrelevant rewards do not weight later actions.

### Group-relative policy optimization [01:04:00-01:14:59]

GRPO samples multiple trajectories for the same prompt and centers each reward relative to the group's reward distribution, avoiding a separately trained value model. DrGRPO removes group-standard-deviation normalization and response-length division, changing the weight given to tasks and trajectories. Every generated token in one trajectory shares its trajectory advantage in the basic formulation. If all group rewards are identical—every rollout fails or every rollout succeeds—the centered advantages are zero and the group supplies no gradient.

### Practical implications [01:15:00-01:17:46]

Sparse binary rewards may leave a weak initial policy with no successes, motivating an SFT cold start, better exploration, curriculum design, or reward shaping with verified intermediate milestones. Across SFT, ReST, REINFORCE, and GRPO, the computational core is similar: weight the log probabilities of actions the agent took; the methods differ mainly in how those weights are obtained.

## Notable Quotes

> “SFT maximizes the probability of demonstrated actions. We would like to maximize the probability that the agent carries out the task.” [08:00]

> “A huge amount of the work in reinforcement learning is reducing the variance in your estimates of the gradient.” [55:14]

> “If every reward in a group matches, the group is degenerate and contributes no gradient.” [01:12:00]

## Concepts Introduced

- [[On-Policy Reinforcement Learning]] — learning from trajectories sampled by the current policy
- [[Expected Return]] — expected trajectory reward under the policy and environment
- [[Reinforced Self-Training]] — alternating rollout generation, reward filtering, and SFT
- [[REINFORCE]] — likelihood-ratio policy-gradient estimator weighted by returns
- [[Reward Baseline]] — action-independent reward offset used to reduce gradient variance
- [[Advantage Function]] — return relative to expected value in a state or history
- [[Reward-to-Go]] — future reward assigned to an action instead of total trajectory reward
- [[Group Relative Policy Optimization]] — estimating advantages from multiple rollouts of the same prompt
- [[DrGRPO]] — GRPO variant that removes group standard-deviation and response-length normalization

## Connections to Other Lectures

Lecture 08 supplies the SFT cold start and trajectory serialization reused by policy-gradient losses. Coding and computer-use benchmarks provide executable environments and rewards, while planning and memory determine the long-horizon policies being optimized. Future RL lectures will address asynchronous/off-policy data and importance weighting.

## Open Questions

- How should sparse task rewards assign credit across long agent trajectories?
- What is the best response when a rollout group contains all failures or all successes?
- When does reward shaping accelerate learning versus introduce exploitable proxy objectives?
