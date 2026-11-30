---
aliases: ["jailbreaking", "Jailbreaking", "Safety Bypass", "Jailbreak", "Prompt Injection"]
tags: [safety, language-models, attack, misuse, adversarial, attacks, security, llm, limitation]
type: concept
first_seen: cs221/17
sources:
  - course: cs221
    lecture: "17"
    timestamps: ["01:02:00", "01:03:00", "01:04:26"]
  - course: cs329z
    lecture: "17"
    timestamps: []
  - course: llm-agents-f24
    lecture: "12"
    timestamps: ["20:00", "25:00", "30:00"]
  - course: mit-6s191
    lecture: "07"
    timestamps: ["14:51", "20:37"]
---
# Jailbreak Attacks

Prompts that get a safety-tuned model to answer questions it was trained to refuse, e.g. asking in the past tense, a grandma bedtime-story framing, leetspeak or base64. Refusal training on a finite set of examples does not generalize over the huge input space, so attack and defense is a cat-and-mouse game.

## Key Points from Sources

- **cs221 Lecture 17**
- **cs329z Lecture 17**
- **llm-agents-f24 Lecture 12**
- **mit-6s191 Lecture 07**

## Related Concepts

- [[Post-Training]] (contrasts with) — attacks safety-tuning defenses
- [[Input and Output Guardrails]] (contrasts with) — Guard models try to catch these
- [[Agent Safety]] (threatens) — Jailbreaks are more dangerous for agents that can take real-world actions.
- [[Representation Engineering]] (defended by) — Representation engineering offers a defense mechanism against jailbreaks.
- [[Adversarial Attack]] (text equivalent of) — Jailbreaking is the text-domain equivalent of adversarial attacks on vision models.
