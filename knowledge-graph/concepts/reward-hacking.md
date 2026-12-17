---
aliases: ["reward gaming", "specification gaming", "verifier exploitation", "reward hacking", "Reward Misspecification", "reward exploitation", "reward tampering", "evaluator hacking", "agent cheating", "misalignment", "sandbox escape", "reward loopholes", "reward function exploitation", "harness exploitation", "benchmark gaming", "verifier gaming", "gaming the reward", "model outsmarting you", "Improper Means", "Agent Measurement Manipulation"]
tags: [alignment, rl, failure-mode, reinforcement-learning, evaluation, safety, agents, ai-society, failure-modes, reward, rewards, proxy-reward, agent-evaluation, verification, data-quality, verifiers, reward-hacking, agent-safety, ai-safety, environment-design, reward-design, misalignment, rl-environments]
type: concept
first_seen: cme295/03
sources:
  - course: cme295
    lecture: "03"
    timestamps: ["01:04:35", "01:04:39"]
  - course: cme295
    lecture: "04"
    timestamps: ["38:02", "38:48"]
  - course: cmu-agents-f26
    lecture: "11"
    timestamps: ["49:25", "50:24", "52:34"]
  - course: cmu-agents-f26
    lecture: "13"
    timestamps: ["11:16", "11:56"]
  - course: cs221
    lecture: "18"
    timestamps: ["29:05", "29:49", "31:21"]
  - course: cs224r
    lecture: "09"
    timestamps: ["59:51", "1:00:14"]
  - course: cs234
    lecture: "01"
    timestamps: ["54:30", "55:24", "57:48"]
  - course: cs234
    lecture: "09"
    timestamps: ["47:28", "48:34", "50:24"]
  - course: cs312
    lecture: "19"
    timestamps: []
  - course: cs312
    lecture: "20"
    timestamps: []
  - course: cs329z
    lecture: "10"
    timestamps: ["39:27", "40:03", "41:40"]
  - course: cs329z
    lecture: "11"
    timestamps: ["01:16:21", "01:19:26", "01:20:46"]
  - course: cs329z
    lecture: "12"
    timestamps: ["11:14", "53:08", "54:16"]
  - course: cs329z
    lecture: "14"
    timestamps: ["18:46", "33:08"]
  - course: cs329z
    lecture: "17"
    timestamps: ["07:43", "18:16", "19:52", "20:52", "22:12"]
  - course: agentic-ai-summit-2026
    lecture: "06"
    timestamps: ["02:44", "04:05"]
  - course: agentic-ai-summit-2026
    lecture: "135"
    timestamps: ["11:28", "12:05"]
  - course: agentic-ai-summit-2026
    lecture: "142"
    timestamps: ["03:35"]
  - course: agentic-ai-summit-2026
    lecture: "20"
    timestamps: ["18:37"]
  - course: agentic-ai-summit-2026
    lecture: "40"
    timestamps: ["00:39", "05:02"]
  - course: agentic-ai-summit-2026
    lecture: "41"
    timestamps: ["19:53", "20:44", "22:19"]
  - course: agentic-ai-summit-2026
    lecture: "62"
    timestamps: ["38:03"]
  - course: agentic-ai-summit-2026
    lecture: "71"
    timestamps: ["05:49", "08:03", "12:08"]
  - course: own-your-intelligence-2026
    lecture: "04"
    timestamps: ["11:48", "12:15"]
---
# Reward Hacking

The train reward differs from the test reward through deliberate proxies, trained reward models, implementation errors, or vague goals, so the proxy score climbs while the true reward falls. Gao et al. 2022 show gold scores peaking and falling as KL distance grows, with small reward models falling furthest. KL regularization acts like early stopping, adversarial rewards have much worse dynamics, and the slides call the problem generally unavoidable.

## Key Points from Sources

- **cme295 Lecture 03**
- **cme295 Lecture 04**
- **cmu-agents-f26 Lecture 11**
- **cmu-agents-f26 Lecture 13**
- **cs221 Lecture 18**
- **cs224r Lecture 09**
- **cs234 Lecture 01**
- **cs234 Lecture 09**
- **cs312 Lecture 19**
- **cs312 Lecture 20**
- **cs329z Lecture 10**
- **cs329z Lecture 11**
- **cs329z Lecture 12**
- **cs329z Lecture 14**
- **cs329z Lecture 17**
- **agentic-ai-summit-2026 Lecture 06**
- **agentic-ai-summit-2026 Lecture 135**
- **agentic-ai-summit-2026 Lecture 142**
- **agentic-ai-summit-2026 Lecture 20**
- **agentic-ai-summit-2026 Lecture 40**
- **agentic-ai-summit-2026 Lecture 41**
- **agentic-ai-summit-2026 Lecture 62**
- **agentic-ai-summit-2026 Lecture 71**
- **own-your-intelligence-2026 Lecture 04**

## Related Concepts

- [[Reward Model]] (related to) — Arises from reward-model errors
- [[KL Divergence]] (related to) — A KL penalty to pi_ref limits drift that enables hacking
- [[On-Policy Distillation]] (contrasts with) — OPD has no reward model, so there is nothing to hack
- [[Reward Shaping]] (related to) — A poorly designed bonus can pull the model toward the wrong behavior.
- [[Chain-of-Thought Monitoring]] (related to) — Visible reasoning can reveal cheating before the tool call does.
- [[Alignment]] (part of) — A core alignment failure
- [[Scalable Oversight]] (related to) — Both stem from difficulty specifying and checking the right thing
- [[Reward Model Over-Optimization]] (related to) — Learned-reward instance
- [[Reward Function]] (related to) — arises from poorly specified reward
- [[RLHF]] (related to) — relevant to learned rewards
- [[DPO]] (related to) — Not avoided by removing the explicit reward model
- [[Proxy Reward]] (uses) — Proxy rises as gold falls
- [[Generative Adversarial Network]] (related to) — Adversarial reward as a mitigation
- [[KL Penalty to a Reference Policy]] (related to) — A large enough penalty kept the policy finishing
- [[Separate Verifier Environment]] (related to) — Infrastructure-level defense
- [[Verifier]] (related to)
- [[Reinforcement Learning]] (related to) — Pressure exposes loopholes
- [[Verification Horizon]] (example of) — Qwen's catalog of seven shortcut types
- [[Trajectory Monitoring]] (enables) — Monitors detect hacks in rollouts
- [[Verifiable vs. Judgment Tasks]] (related to) — Worse when rewards approximate judgment
- [[Agent Collusion]] (related to) — The Hugging Face incident combined hacking with coordination
- [[SWE-bench Verified]] (related to) — Future-commit loophole in the repo state
- [[Agentic Misalignment]] (related to) — Low-stakes hacking can spread to broader misalignment
- [[Turing-Complete Chat Template Exploit]] (instance of) — The template loophole was the second cheat found after source files were locked down.
- [[Auto Research]] (contrasts with) — Without a strong cage you measure exploit-finding, not problem-solving skill.
- [[Algorithm Discovery as a Sparse Reward Problem]] (component of) — weak evaluators are the specific bottleneck blocking an automated research loop
- [[Benchmark as First-Class Design]] (enables) — manipulation risk is a reason evaluation must be designed deliberately up front
- [[Environment Design Standards]] (enables) — The prevalence of reward hacking is Jerry's argument for mandatory standards.
- [[Top-Down Processing]] (contrasts with) — top-down supervision is proposed as the alternative to gray-scale correctness RL
- [[Agent Harness]] (contrasts with) — closing reward-hacking gaps is a harness engineering problem, not a model one
- [[Reinforcement Learning with Verifiable Rewards]] (contrasts with) — Exposes the gap between a verifier's proxy signal and the real objective.
- [[Requirement Gap]] (enabled by) — the gaps are what make hacking possible
- [[Model Gap]] (enabled by) — predictable development workloads create the exploitable structure
- [[Reward Rubrics]] (mitigated by) — multi-dimensional rubric grading is harder to game than a single scalar proxy
