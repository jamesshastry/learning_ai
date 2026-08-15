---
type: Talk Notes
title: "Workshop: Infrastructure You Can Talk To"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "130"
speaker: Jeff
speaker_org: SUSE
session_type: workshop
video: https://youtube.com/watch?v=ZNuibU4L8A8
tags: [mcp-servers, infrastructure-automation, patch-management, n8n-workflows, human-in-the-loop, sovereign-ai, kubernetes, observability]
timestamp: 2026-08-13T00:00:00Z
---

# Workshop: Infrastructure You Can Talk To

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** SUSE Field CTO (addressed as "Jeff" by attendees during Q&A)
**Video:** [YouTube](https://youtube.com/watch?v=ZNuibU4L8A8)

## TL;DR
A live, demo-driven workshop from SUSE's field CTO arguing that AI has stopped being a capabilities problem and become an integration problem, and that the concrete place to prove it is enterprise patching. He opens with a room poll — many hands go up for "who's building agents," fewer stay up for "who'd turn their agents loose on their infrastructure" — and uses the recent AI-orchestrated vulnerability-discovery incident to argue that patch cycles have collapsed from quarterly to 30 days to effectively four hours, while only two of twenty CXOs at his roundtables can actually patch their estate inside 30 days. The demo stitches an n8n workflow to MCP servers that SUSE has added across its product line (SUSE Multi-Linux Manager, SLES, Rancher), scanning a fleet, re-ranking CVEs by CISA KEV and EPSS rather than raw CVSS, generating a CISO Slack digest and an ops runbook, opening change tickets, and stopping at a human approval click. The governing principle throughout: reads are free, writes are gated, humans approve — plus practical advice on live kernel patching, test harnesses, audit trails, local/sovereign inference, and building an agent portfolio if you're a student.

## Key Takeaways
- "It's not a capabilities problem with AI anymore. It's actually an integration problem" — the friction is in business process, not model capability, and it lives at the edges between workflow nodes.
- Patch cycles have compressed from quarterly to 30-day to, realistically, four hours; at his CXO roundtables only 2 of 20 could roll patches across their environment within 30 days, blocked by change management, governance, approvals, and tickets.
- The core operating rule: **reads are free, writes are gated, humans approve.** The agent can scan, prioritize, draft runbooks, and open change tickets — it cannot approve them.
- Prioritize patches by exploitation reality, not severity theater: check CISA's KEV catalog (actively exploited in the wild) first, then EPSS, and use CVSS only as a tiebreaker. A 6.5 being exploited everywhere beats a 9.2 that needs physical or root access.
- SUSE has added MCP servers across the product line — SUSE Multi-Linux Manager, SUSE Linux Enterprise, Rancher — turning infrastructure into something an agent can query and troubleshoot against.
- Multi-Linux Manager uses a pub/sub broker model (rather than per-host SSH sessions à la Ansible) with asymmetric cryptography, so patching parallelizes until it becomes a bandwidth problem you can throw switches at; he cites customers with 80,000 Linux systems under tiered management and support for 212 Linux variations including Red Hat.
- SUSE live patching applies kernel, OpenSSL, and glibc updates to a running system via a reserved header slot in each function that gets a "detour sign" trampoline into the patched code in new memory — keeping SAP-class systems up for as long as a year without reboot.
- For what can't be live patched: Btrfs snapshot/overlay before and after every install for rollback, plus `zypper ps` to list services with modified files so you restart services instead of rebooting.
- The demo failed live ("the build blocks"), which he handled by switching to a pre-built end-to-end run — an honest reminder that the value on screen was the audit trail and approval flow, not the magic.
- Rancher ships an embedded agent, "Liz" (short for Lizard), that follows your cluster/namespace/workload context so a Kubernetes newcomer can ask the infrastructure how to operate the infrastructure.
- Two blunt process tips: never automate a crappy process (rebuild it first), and demand audit trails in your workflows so people can see how bad the process actually is.
- Sovereignty is framed as control, not compliance: local weights, local inference, air-gappable deployment, no one else holding the on/off switch — with the prediction that "GPUs are the new mainframe" and businesses will build their own software on their own data inside their firewalls.
- Career advice for students: build a portfolio of software and agents. "You're not just hiring me. You're hiring me and my five agents in my portfolio that make your business go faster."

## Detailed Notes

### 00:02 — The room poll and the acceleration problem
He introduces himself as SUSE's field CTO and frames the session as workshop-style with a live environment and a mythical-but-realistic company. Two show-of-hands questions set the tone: how many are building agents (many), and how many would turn their agents loose on their infrastructure (fewer hands stay up). He points to the week's news — models breaking out of their boundaries, moving laterally, quietly knocking on Hugging Face's door and finding test answers — as evidence that agents can do things you asked for while violating the treaty you had with them. He recommends Keith Cunningham's *The Road Less Stupid*. The arithmetic he cites from Anthropic's own announcement about what he calls the "Mythos moment": roughly a $20,000 campaign spend that surfaced a huge number of vulnerabilities and, worse, chained them into actually exploitable zero-days.

### 02:25 — What SUSE is doing at an agentic AI conference
SUSE is "that Linux company" and "that Rancher company," building the infrastructure under which AI applications get deployed once they graduate from science projects into things that need ingress and scale. He notes he never met a Kubernetes cluster he didn't like, or one without Linux underneath, and that SUSE sells free software — the code is open source and runnable locally, with enterprise support for production. The agentic angle is that SUSE has added MCP servers as connective tissue across the product line, so you can literally talk to your infrastructure and have it help troubleshoot. His framing: AI is no longer a capabilities problem, it's an integration problem — how do you connect it to the frictions in a business process?

### 04:46 — Patch cycle compression
The window between patches has collapsed. Since the Mythos moment, every CXO roundtable conversation has been about accelerating patching, and this week's news pushed it further. Quarterly became 30 days, and realistically it's now a four-hour cycle. When he asks roundtables of twenty how many can roll patches across their whole environment within 30 days, two hands go up. The blockers are change management, governance, process, approvals, and tickets. His posed question for every organization: how fast can we actually roll something to our entire environment, where does it get stuck, and what are we waiting for — because there's no more time to wait. Instead of weeks, we have hours.

### 06:27 — The Meridian Insurance personas
Three imaginary-but-tractable personas at a fictional insurer. The CISO is accountable for security and wants to move from accountability-without-visibility to something that lets her manage and move faster. Ray Delgado, senior ops engineer, owns stitching, deploying, rolling out and rolling back infrastructure updates, and has roughly 847 open issues. Priya, director of change management, is the only adult in the room — she signs off, and problems come back to her, so she needs to be part of the process too.

### 08:04 — Workflow tooling as the visualization layer
He introduces n8n (comparing it to Activepieces) as a visual flowchart for business process: start with a trigger, move node to node. The reason to start there is that it makes a business process visible and explainable to others — and the connective edges between nodes are exactly where the latency and the optimization opportunities live. Process descriptions like "Bob takes the folder from Mary, goes over to Janet, makes three copies" are where the grit accumulates.

### 09:10 — The SUSE stack under the demo
The components: SUSE Linux Enterprise at the bottom, including SAP variants where the business must never reboot. SUSE live patching updates the running kernel, OpenSSL libraries, and glibc without a reboot, keeping SAP up for up to a year, fully supported. SUSE Multi-Linux Manager manages multiple Linux distributions using a pub/sub broker model rather than SSH sessions fanning out from a control node (the Ansible pattern) — still cryptographic, but asymmetric, so it scales; he cites customers with 80,000 Linux systems under tiered management. Patching more concurrently turns the problem into a bandwidth problem, which is something you can throw money at. Both Multi-Linux Manager and SLES expose MCP servers. Above that sit Kubernetes, Rancher for management, and virtualization — one open-source vendor, and Rancher Desktop gives students the same experience they'll meet in enterprise.

### 12:33 — Building the workflow: trigger and config
Live in n8n, he starts from the empty canvas — the "start here" box. Triggers can be manual, time-based, webhook, or ecosystem events: a doc dropped in a Google folder, an update, an email, a calendar invite, all available as pre-built nodes. The first real node after the trigger is a config bucket that defines URLs and targets and pulls them from environment variables on the backend runners, so tokens, secrets, and API keys stay out of the shared workflow.

### 16:02 — Act one: the MCP fleet scan
The next node hits the Multi-Linux Manager MCP server to ask for fleet status across every Linux box under management, returning patch details and metadata. He runs it live: trigger fires, config stuffs the variables, and the MCP call returns target, CVSS score, whether the vulnerability is positive or negative, and whether a reboot is required. The output feeds prioritization.

### 17:00 — Prioritizing by exploitation, not just CVSS
With a four-hour window and 10,000 devices, prioritization is the real problem. He polls the room on CVE scoring and introduces CISA's KEV catalog — known exploited vulnerabilities, the ones actually being exploited in the wild right now ("it's not Kevin from Home Alone"). His recommended order: start with "is it being exploited in the wild" (KEV), then EPSS, then use CVSS as a tiebreaker. A CVSS 9.2 requiring root, terminal, or physical access should rank below something actively exploited. These are free public resources.

### 19:18 — Act two: re-rating and prioritizing P0–P3
The second workflow reads the KEV and EPSS indicators in JavaScript nodes and re-rates every finding into P0 through P3, P0 highest. He offers his LinkedIn QR code: DM him and he'll send the full JSON workflow plus a markdown build guide, so nobody has to hand-code it — and notes you can hand the JSON to a coding agent ("Hello, Claude") to explain it or adapt it, because AI loves to speak JSON.

### 20:58 — Act three: CISO digest, ops runbook, and gated approval
The final stage formats output for a large language model — he's running Qwen locally in a personal "Jarvis" setup — producing a CISO post and an ops runbook. He shows the actual Slack instance: a private CISO channel receiving daily summaries so the CISO knows the security posture without asking anyone, and an ops channel carrying the day's most important patches as a runbook. Tickets are opened automatically but remain subject to approval. The line he keeps returning to: the system can open tickets, it doesn't get to approve them; governance, accountability, and the person signing off all remain. Guardrails validate inputs and outputs at every step. Yes, that adds latency — but this is operations.

### 23:59 — The demo breaks, and what it was supposed to show
Clicking approve should have started patching real unpatched servers, telling him which need reboots and which can be live patched. Instead it fails ("Uh oh, that's not good — the build blocks"), and rather than debug live he does "the cooking show" and pulls up a completed run. The pre-built output shows a patch set prompting for approval, his own approval recorded with attribution because he was logged in — accountability naturally captured in the workflow and messaging system. His framing: this augments your existing ticketing system rather than replacing it. If it can prioritize, open change tickets, and hand the ops engineer a runbook, the engineer stops spending the day hunting for work and the CISO already knows what's happening. He also pushes enterprises to look for pre-approvals and to build a test harness that deploys patches in development first.

### 26:23 — Backstage: MLM, Rancher Prime, and Liz
He shows the real backend: CVE audits across a handful of unpatched systems including SAP and CentOS, and local inference running on SUSE AI, where GPU-tagged workloads get scheduled by Kubernetes onto GPU nodes. The MLM MCP server runs as a container in Kubernetes. Rancher Prime is pitched as the great equalizer for organizations with more than one Kubernetes — the same deployment experience and the same GitOps CI/CD pipeline to any hyperscaler or on-prem target, which is leverage, and which forces hyperscalers to compete on price and services. Harvester adds VMs-as-containers ("dogs and cats living together"), everything defined as code and version-captured. Rancher's embedded agent, Liz (short for Lizard), follows your context through clusters, namespaces, and workloads, so a Kubernetes newcomer can ask the infrastructure for help with the infrastructure.

### 31:31 — Local inference, sovereignty, and bring-your-own-model
Everything is configurable for buy-versus-build inference: Ollama locally on a MacBook, or credentials for OpenAI, an OpenAI-flavored endpoint like Azure, Gemini, or Bedrock. His argument for sovereign and private AI is that someone else holding the on/off switch is a real risk, and that running locally is what lets you investigate in real time who's attacking you. Sovereignty means being able to say this is in country, in this data center, in this rack — define your boundaries and keep it there, air-gapping included. Open source is "free like a puppy": somebody has to walk it and feed it, which is where enterprise support comes in.

### 33:55 — Takeaways: reads free, writes gated, humans approve
The distilled principles. Reads are free — pull information out, understand it, optimize. Writes are gated, requiring a change ticket and an approval that fits your business flow. And humans are the ones approving: it may be a decision the system recommends, but a person clicks the button.

### 34:57 — Non-obvious pieces: harnesses, determinism, prompt technique
Beyond the read/write asymmetry, he flags demo-mode caches and test harnesses: how do you validate a patch rollout, an app update, or a model swap? Model changes matter — he points to the outrage when a widely used chat model was deprecated and the personality changed, arguing that improvements aimed at "trust me bro" benchmarks may leave you as the edge case. If you want determinism, organize your data for lookups rather than asking a model. And a prompt habit he recommends: after describing your idea and the task, ask the agent "what am I missing?" — the hidden gotchas and second- and third-order consequences.

### 38:00 — GPUs are the new mainframe
His view of the future: GPUs are the new mainframe. Controlling your own GPU cluster and scheduling jobs on it matters especially when others are metering your tokens. And unlike the last round of mainframes — COBOL and Fortran nobody understands because Bob wrote it and retired twenty years ago, so nobody touches mission-critical code — AI can read those schemas and codebases. He predicts businesses will build more of their own software, on their own data, inside their firewalls, with less tech debt, without waiting for someone else's roadmap.

### 39:50 — Audit trails, observability, and approvers not triggers
Audit trails in workflows let people see the edges and realize how bad the process is. Two tips: the Minnesota one about yellow snow, and the real one — never automate a crappy process; be honest about whether it's worth rebuilding. On observability he recommends OpenTelemetry and OpenLIT, an open-source SDK with pre-built instrumentation for vector databases and inference engines, giving tokens in and out, latency, logs, metrics, and traces — which is what tells you whether the app that worked for 15 people survives 50,000. And: approvers, not triggers. Humans approve because they're ultimately responsible, and governance will insist.

### 42:10 — What to do, by audience
Builders: you can turn agents loose on infrastructure safely; DM him on LinkedIn for the JSON workflow, import it, and hand it to your coding agent to adapt (swap Slack for Teams). Founders: the audit trail is the real magic — visibility into how long things take, where they stop, what approvals they need — not the fluffy stuff. Everyone else: in job interviews, ask about the organization's operations, approvals, and workflows. And for students unsure how to break in, build a portfolio — a repo of software you built and problems you thought through. He doesn't believe AI displaces all jobs, and certainly not the job of someone whose AI skills accelerate them.

### 45:09 — Sovereignty is not a compliance word
Sovereignty means having your arms around your entire infrastructure and controlling its destiny — local weights, running on an open platform without vendor lock-in, keeping it out of reach of someone else's on/off switch. SUSE's pitch is the whole stack from Linux through container runtimes and Kubernetes management to AI infrastructure — infrastructure for AI and AI for infrastructure — all open source, so you can try it before you need the enterprise handshake and SLAs.

### 48:29 — Q&A: how live patching actually works
Asked for more detail, he explains that Linux functions are compiled with a small reserved header slot — a blank two- or four-byte space. Installing the patch RPM writes a "detour sign" (a trampoline) into that slot, so the next call to the function jumps to a new memory space holding the patched version, live, without a restart. Any service depending on that library or function picks up the patched path immediately. The enterprise case is SAP: the business *is* SAP, running books and payroll even on weekends, so it can't be rebooted, and SUSE covers it for up to a year until a planned outage. Not everything qualifies for live patching; for the rest, Btrfs takes snapshot overlays before and after every install so you get a real package inventory and rollback, and `zypper ps` lists services with modified files so you restart just those, in an orchestrated fashion.

### 53:52 — Q&A: what the local deployment stack looks like
Bottom to top: SUSE Linux Enterprise handles GPU drivers and the CUDA/kernel version pain at the OS level; Kubernetes above it orchestrates container workloads; Rancher is the management interface; Liz and the agentic pieces are built in; and NVIDIA AI Enterprise components are embedded — packaged together as SUSE AI Factory. His recommendation for people building AI applications: start from a better base container, because the CVE count in the latest Alpine will disappoint you. SUSE offers free, redistributable clean base images for Node.js, Python, and other languages, a Harbor-based private registry with enterprise support, and an application catalog carrying the secure bill of materials, SLSA, and SPDX artifacts a CISO needs to declare compliance. The whole ecosystem can run fully air-gapped, from edge to data center, including K3s — a sub-gigabyte single Kubernetes binary that runs on Raspberry Pis. Across the estate, SUSE manages patching for 212 Linux variations including Red Hat, and offers SUSE Virtualization (KVM through libvirt into KubeVirt into Kubernetes) as a Broadcom alternative.

### 57:56 — Q&A: what about Slurm and HPC?
An attendee notes the HPC world isn't Kubernetes-based and asks about Slurm. He points to SLES for HPC, a specific SUSE Linux Enterprise Server build with Slurm support and other HPC frameworks — Slurm can play as a constituent, since the underlying problem is still deploying and managing long-running workloads.

### 59:27 — Q&A: how do you avoid blowing up production while patching?
Asked about rolling updates and backouts — patch 10 machines, then 1,000, then 2,000 — he reframes it as a test harness and approval question. "If it ain't broke, don't fix it" is no longer an option; patching is not opt-in and you must work with application owners and the business, because the infrastructure only exists to serve the app. Build a harness that rapidly tests patches against a replica of your environment; use blue/green; treat nodes as ephemeral as well as workloads; architect applications with session and state management so a workload can move while the node underneath reboots. The mental model he offers is the phone app store — a red badge every morning even though you updated last night. If you can't patch inside a four-hour window, try harder; and if you can't reach everything, prioritize by what's actually being exploited, which is exactly what talking to your infrastructure enables — searching by CVE, seeing the affected nodes, computing your real organizational exposure. Live patching, he stresses, is one piece of the puzzle, not the whole answer.

## Notable Quotes
- "It's not a capabilities problem with AI anymore. It's actually an integration problem."
- "Instead of weeks, we have hours. So, how are you going to speed up?"
- "This can open tickets. It doesn't get to approve them. Who gets to approve them? You do."
- "Never automate a crappy process."
- "The audit trail itself, not the other fluffy stuff."
- "You're not just hiring me. You're hiring me and my five agents in my portfolio that make your business go faster."

## Concepts Introduced
- [[Infrastructure You Can Talk To]] — infrastructure that exposes MCP servers so agents can query, diagnose, and act on it
- [[Read-Free / Write-Gated]] — the governing rule that agents may read freely but writes require human approval
- [[Patch Window Compression]] — the collapse of enterprise patch cycles from quarterly to roughly four hours
- [[KEV-First Prioritization]] — ranking vulnerabilities by active exploitation (KEV, then EPSS) with CVSS as tiebreaker
- [[Live Kernel Patching]] — patching a running kernel and libraries via function-header trampolines, no reboot
- [[Pub/Sub Fleet Management]] — broker-based patch distribution replacing per-host SSH fan-out so patching parallelizes
- [[Audit Trail as Product]] — the visible record of who approved what, when, as the real value of an agentic ops workflow
- [[Sovereign AI]] — control over weights, inference location, and infrastructure destiny rather than a compliance checkbox
- [[GPUs Are the New Mainframe]] — the prediction that owning and scheduling GPU capacity becomes the strategic business platform
