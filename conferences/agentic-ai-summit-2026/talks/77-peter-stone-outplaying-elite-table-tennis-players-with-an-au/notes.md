---
type: Talk Notes
title: "Outplaying Elite Table Tennis Players with an Autonomous Robot"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "77"
speaker: Peter Stone
speaker_org: Sony AI
track: atlas
session_type: keynote
video: https://youtube.com/watch?v=G9E2IyiRZ-o
tags: [robot-learning, reinforcement-learning, table-tennis, sim-to-real, event-based-vision, multi-agent-systems, embodied-ai, real-time-control]
timestamp: 2026-08-13T00:00:00Z
---

# Outplaying Elite Table Tennis Players with an Autonomous Robot

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Peter Stone (Sony AI)
**Video:** [YouTube](https://youtube.com/watch?v=G9E2IyiRZ-o)

## TL;DR
Peter Stone presents ACE, the Sony AI table tennis robot that is, he argues, the first robot to beat a professional athlete at their own sport under near-regulation Olympic rules — including serving its own ball. The system rests on three contributions published on the cover of Nature: a perception stack of nine ball-tracking cameras plus three event-based gaze-control cameras that recover spin from the ball's printed logo with no artificial markers; a reinforcement learning controller trained in a physics-informed simulator with an asymmetric actor-critic (true state to the critic, noisy state to the actor) acting through a learned "feasible action" hypercube action space fed to a model-predictive controller; and a custom ultralight robot, mass-optimized down 5 kg from its original design, able to hit the ball at 20 m/s every 0.8 s. The RL is deliberately scoped to low-level *skills* (how to swing given an incoming ball, a target, and a desired spin) rather than tactics or strategy, with serves generated separately by an evolutionary process that yields a diverse, unpredictable serve library. Results progressed from mixed outcomes against university players (Nature data through December 2025) to spring-2026 wins over a former world-No.5 woman and a former world-No.99 man, establishing that AI agents can reach expert human performance in fast, physically embodied, adversarial real-time decision making.

## Key Takeaways
- The robot plays under effectively regulation Olympic rules — same player area, and it must serve itself via a ball-toss cup; the only concession is that the human may not cross the net, for safety.
- Hardware spec driven by professional-level play: hit the ball at 20 m/s roughly every 0.8 seconds. A custom robot with 6 revolute arm joints plus 2 base joints in the XY plane was mass-optimized to shed 5 kg from the original design.
- Perception uses nine cameras for ball XYZ position plus three event-based gaze-control cameras that track spin from the ball's own logo — no artificial markers — feeding speed and spin to the RL agent in real time.
- Training is in a physics-informed simulator whose noise model, ball distribution model, and physics model are fit from real-world data, with an asymmetric actor-critic: the critic sees true state, the actor sees noisy state, and only the actor is deployed.
- The action space problem was solved with "feasible action for optimal control": the counter-intuitive reachable set of the end effector is mapped onto a hypercube where every point is feasible, with a model-predictive controller driving the end effector to the RL-chosen target.
- Stone draws a sharp hierarchy — skills (how to swing) vs. tactics (where to aim) vs. strategy (point-to-point and match-level); nearly all of the RL sits at the low-level skill layer.
- Serves come from a separately evolved library, using an evolutionary process to produce diverse backspin/topspin/placement variants so the serve is not predictable, after which control hands off to the standard RL policy for the rally.
- Results: the Nature paper covers through December 2025 (mixed wins and losses, some professional-level opponents); a blog release roughly a month before the talk reported spring wins over a woman once ranked 5th in the world (two-time Olympic silver medalist) and a man once ranked 99th.
- Measured performance: the robot hits slightly harder than professional humans but still imparts less spin — an explicit remaining gap.
- Lineage and open questions: this follows Sony AI's GT Sophy (Nature cover ~4 years earlier, first agent to beat the best humans at a real-time control task, Gran Turismo) and Scaramuzza's drone racing (real-world but not head-to-head). Open: beating the world champion, using the robot as a training partner for pros, and doing any of this on a humanoid — which Stone says remains far off.

## Detailed Notes

### 00:02 — Framing and UT Austin context
Stone opens by placing himself at both UT Austin and Sony AI, and previews the headline claim: the first robot that can beat a professional athlete at their own sport. He notes he is about to become head of a new school of computing at UT Austin uniting three departments, that he founded Texas Robotics, and that UT will host the Conference on Robot Learning in November. He flags the Good Systems ethical AI initiative and UT's AI education work, including a free public AI literacy course ("Essentials of AI for Life and Society") for non-majors and a $10,000 online master's.

### 01:10 — The unifying research question and prior domains
His research is unified by one question: to what degree can autonomous intelligent agents learn in the presence of teammates and/or adversaries in real-time dynamic domains? The lab publishes in multi-agent systems, robotics, and reinforcement learning. He walks through robot soccer (RoboCup, whose stated goal is a humanoid team beating the World Cup champions on a real field by 2050), showing an old NAO-era clip and a recent one with faster Booster humanoids where the walking and kicking skills are learned with RL — including a clip of Stone himself leaving a ball for a robot, which turns and scores. He also covers RoboCup@Home general-purpose service robots (putting away groceries, setting the table) and social navigation on Austin's hike-and-bike trails with Joydeep Biswas.

### 03:01 — GT Sophy and the Oopsie failure dataset
Before table tennis, his Sony AI team put GT Sophy on the cover of Nature about four years earlier: the first AI agent to beat the very best humans at a real-time control task, Gran Turismo, with green cars trained by end-to-end RL outracing white cars driven by top human drivers. He also plugs a newly publicized community-sourced dataset, "Oopsie data," which collects and annotates *robot failures* rather than successes, led by a postdoc in his lab, and asks the audience to contribute.

### 04:25 — Why table tennis, and what was missing
The ACE table tennis work is a large team effort led by Peter Dürr, featured on the cover of Nature roughly three months earlier (April 23). Motivation: games have long been AI benchmarks, first in turn-taking settings (chess, Go, poker), then real-time control (GT Sophy). Real-world superhuman performance had been shown in drone racing by Davide Scaramuzza's lab, but not head-to-head competitively. Table tennis is one-on-one adversarial and has motivated robotics research since the mid-1980s; a Google system (which the next speaker, Vincent, worked on) played well but cooperatively. No prior robot had beaten expert-level players under Olympic rules.

### 06:02 — The match setup and physical constraints
The demo video shows the robot against a woman who won two Olympic silver medals and was once ranked 5th in the world (ranked around 11th at match time). The robot serves itself using a cup that tosses the ball. It is explicitly not a humanoid: the form factor was custom-designed to be as light as possible so it can hit at 20 m/s every 0.8 s, the threshold Stone gives for professional-level play. Nine cameras recover ball XYZ; three event-based gaze-control cameras track spin. The overhead layout shows the player area and the robot workspace, with the single safety concession that the human cannot cross the net.

### 07:31 — Skills, tactics, strategy, and the RL setup
The three Nature contributions are perception, RL for control, and the robot hardware. The core control problem is: given an incoming ball, a target, and a desired spin, how should the arm move? Stone labels that a *skill*, distinguishing it from *tactics* (where to aim) and *strategy* (longer-horizon point-to-point or game-to-game play); nearly all the RL sits at the skill level. Training happens largely in a physics-informed simulator whose noise model, ball distribution model, and physics model are grounded in real-world data. The learner is an asymmetric actor-critic — the critic receives true state, the actor receives noisy state — and only the actor is deployed on hardware.

### 08:43 — Feasible action spaces and reactive recovery
A key technical hurdle was the action space: with a 6-DOF arm on a 2-DOF base, the set of end-effector-reachable points is highly counter-intuitive. The team maps it to a hypercube in which every point is feasible — "feasible action for optimal control" — and a model-predictive controller drives the end effector toward the RL-chosen target. A slowed-down video shows the robot committing to a forehand, the ball clipping the net, and the robot re-adjusting mid-motion to swing back the other way and still return it; more net-ball recovery examples are on the project blog.

### 09:59 — Event-based spin perception
The event-based camera tracks spin with no artificial marker on the ball, using only the printed logo. A mirror-based gaze mechanism follows the ball's XYZ position while speed and spin are estimated in real time and passed as input to the RL agent. Stone notes the irony that this is a robot video you must *slow down* to watch, unlike the usual sped-up robot demos, and shows arm-mounted camera footage of the spin/speed tracking driving the hit decision.

### 10:48 — Custom hardware and the evolved serve library
The robot itself is the third contribution: an optimization process stripped away all mass not needed for structural stability, cutting 5 kg from the original design to reach the required speeds and frequencies, with six revolute joints and two base joints in the XY plane. Separately, a serve library is produced by an evolutionary process to guarantee diversity — backspin, topspin, varied placement — so serves are not predictable; the robot picks one to open the point before handing off to the standard RL controller for the rest of the rally.

### 11:46 — Results against university and professional players
The Nature article reports results through December 2025: a mix of losses (red) and matches where the robot won at least one game (green), with professional-level opponents marked. A blog released about a month before the talk covers spring results, including wins over the former world-No.5 woman and a man once ranked 99th in the world. Ball-speed data from April 2025 and 2026 shows the robot hitting slightly faster than professional humans but imparting less spin. Male professionals hit harder than female professionals, and the robot beat that opponent too, even at very high speeds.

### 13:00 — Summary and open questions
The closing video is a warm-up rally — not an attempt to win — in which the professional player is visibly enjoying herself. The summary claim: for the first time, AI agents have reached expert-level performance in tasks requiring fast real-time decision making in physical space. Open questions: can the robot beat the world champion (unknown); can pros use these robots to improve, where there are already examples of professionals discovering shots they would not otherwise have tried; and could this be done with a humanoid, which Stone says is still very far off. He points to a later main-stage talk by Michael Spranger, president of Sony AI, covering this and GT Sophy.

## Notable Quotes
- "To what degree can autonomous intelligent agents learn in the presence of teammates and or adversaries in real-time dynamic domains?"
- "It has to be able to move 20 m per hit the ball 20 m per second every 8/10 of a second. That's to get to professional level play."
- "There's no artificial marker on the ball, so it's just using the the the logo that's there."
- "For the first time we've shown that AI agents can reach expert level performance in tasks that require fast real-time decision-making physical space."

## Concepts Introduced
- [[Skill vs. Tactics vs. Strategy]] — Three-level decomposition of table tennis decision making, with RL applied almost entirely at the low-level skill layer.
- [[Feasible Action for Optimal Control]] — Mapping a robot's awkward reachable end-effector set onto a hypercube in which every action is guaranteed feasible.
- [[Asymmetric Actor-Critic]] — Sim training where the critic sees true state and the actor sees noisy state, so only the noise-robust actor is deployed.
- [[Physics-Informed Simulator]] — Simulator whose noise, ball-distribution, and physics models are fit from real-world data to support sim-to-real transfer.
- [[Event-Based Spin Perception]] — Gaze-controlled event cameras estimating ball spin and speed in real time from the ball's printed logo, without markers.
- [[Evolved Serve Library]] — A diverse set of serves generated by an evolutionary process so the robot's opening shot stays unpredictable.
- [[ACE Table Tennis Robot]] — Sony AI's custom lightweight robot that beat professional-ranked table tennis players under near-regulation Olympic rules.
