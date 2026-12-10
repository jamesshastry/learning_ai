---
aliases: ["jailbreaking", "Jailbreak", "Jailbreaking", "Safety Bypass", "Prompt Injection"]
tags: [safety, language-models, attack, misuse, adversarial, attacks, security, llm, limitation]
type: concept
first_seen: cs221/17
sources:
  - course: cs221
    lecture: "17"
    timestamps: ["01:02:00", "01:03:00", "01:04:26"]
  - course: cs329z
    lecture: "17"
    timestamps: ["52:58", "53:40", "54:08"]
  - course: llm-agents-f24
    lecture: "12"
    timestamps: ["20:00", "25:00", "30:00"]
  - course: mit-6s191
    lecture: "07"
    timestamps: ["14:51", "20:37"]
---
# Jailbreak Attacks

Simple prompt tricks, such as a template attack or forced tool calls, that make an agent carry out harmful requests. On AgentHarm (about 11 harm types, over 100 tools), GPT-3.5 Turbo almost never refuses, and Claude 3.5's high refusal rate falls sharply under the template attack while its harm score rises. Agents make misuse worse because they carry out the steps.

## Key Points from Sources

- **cs221 Lecture 17**
- **cs329z Lecture 17**
- **llm-agents-f24 Lecture 12**
- **mit-6s191 Lecture 07**

## Related Concepts

- [[Post-Training]] (contrasts with) — attacks safety-tuning defenses
- [[Input and Output Guardrails]] (contrasts with) — Guard models try to catch these
- [[Adaptive Attacks]] (related to) — Attacks tuned against defenses
- [[Agent Safety]] (threatens) — Jailbreaks are more dangerous for agents that can take real-world actions.
- [[Representation Engineering]] (defended by) — Representation engineering offers a defense mechanism against jailbreaks.
- [[Adversarial Attack]] (text equivalent of) — Jailbreaking is the text-domain equivalent of adversarial attacks on vision models.
