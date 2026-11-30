---
type: Lecture Notes
title: "Logic I"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "15"
video: https://youtube.com/watch?v=Q7V13XriJEc
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/?trace=propositional_logic
tags: [logic, propositional-logic, entailment, satisfiability, model-checking, soundness, completeness, knowledge-base, inference]
timestamp: 2025-11-10T00:00:00Z
---

# Logic I

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=Q7V13XriJEc)
**Lecture material:** [Executable lecture: propositional_logic](https://stanford-cs221.github.io/autumn2025-lectures/?trace=propositional_logic)

## TL;DR
This is the last technical topic of the course and the start of the logical-reasoning unit. The lecture treats a logic as a language with three ingredients: syntax (which formulas are valid), semantics (what formulas mean) and inference rules (how to derive new formulas). Propositional logic is used as the simplest worked example. A model is a truth assignment, an interpretation function evaluates a formula in a model, and a formula's meaning is its set of models $M(f)$. A knowledge base (KB) is a set of formulas. Adding a formula to a KB shrinks its models by a degree that gives three cases: entailment, contradiction and contingency. These cases implement Ask and Tell, and they reduce to two satisfiability calls handled by a SAT solver (model checking). Last, syntactic derivation (modus ponens, forward inference) is linked to semantics through soundness and completeness.

## Key Takeaways
- **Logic is a language defined by syntax, semantics and inference rules.** Its selling point today is compact expressivity. Before the 1990s it was the dominant AI paradigm, but it was deterministic (no uncertainty) and rule-based (no learning from data).
- **A formula's meaning is the set of worlds in which it is true.** A model $w$ assigns true or false to every propositional symbol, so $n$ symbols give $2^n$ models. $M(f)=\{w:\mathcal{I}(f,w)=1\}$. A short formula can denote a huge set of models.
- **A knowledge base is a set of constraints on possible worlds.** $M(KB)$ is the intersection of the models of its formulas, which equals the models of their conjunction. Adding facts can only shrink $M(KB)$. This is monotonic, unlike probabilities, which can go up or down.
- **Entailment, contradiction and contingency classify how much a new formula shrinks $M(KB)$.** No change means entailment, $\emptyset$ means contradiction, and anything in between means contingency. Ask answers yes, no or I don't know. Tell answers "I already knew that", "I don't buy that" or "I learned something new".
- **Everything reduces to satisfiability.** KB entails $f$ iff KB contradicts $\neg f$. Two satisfiability calls, one on $KB\cup\{\neg f\}$ and one on $KB\cup\{f\}$, resolve the three outcomes. Enumerating models is only a proof of concept. Real systems use SAT solvers, which are NP-complete in the worst case but practical on very large instances.
- **Bayesian networks and propositional logic are two views of the same thing.** Random variables correspond to propositional symbols, assignments to models, evidence to the KB, and queries to Ask. Probabilities generalize the yes/no/don't-know answers to a number in $[0,1]$. Logic lets evidence and queries be arbitrary formulas.
- **Soundness and completeness connect syntax to semantics.** Derivation $\vdash$ is a syntactic operation, and entailment $\models$ is semantic. Sound means $\{f:KB\vdash f\}\subseteq\{f:KB\models f\}$ (nothing but the truth). Complete means the reverse inclusion (the whole truth).

## Detailed Notes

### Motivation: Reasoning as Symbolic Manipulation [00:00–03:36]
- The course builds agents that perceive, act, reason and learn. So far the reasoning tools were search, MDPs, games and Bayesian networks (probabilistic reasoning). Now comes logical reasoning, with propositional and first-order logic. In some ways it is more primitive than probabilistic reasoning because it ignores uncertainty, but that simplification enables other things.
- Warm-up: if $A+B=10$ and $A-B=4$, what is $A$? A student answers 7. The point is how it was solved. Nobody enumerated all $(A,B)$ pairs, as in search. They added the equations to get $2A=14$ and divided by two. This is algebra, an instance of symbolic or logical reasoning, and it handles infinitely many candidate solutions.
- Historical note: logic was what people meant by AI when John McCarthy coined the term. Problems: it is deterministic (true or false only), and the amount of information it can use is limited, because it does not exploit data. Machine learning addressed that. The reason to study it anyway is **expressivity in a compact way**.

### Logic as a Language [03:36–08:30]
- A language lets you represent knowledge about the world and reason with it. Why not natural language, now that we have language models? Two examples show that natural language is slippery:
  - "A dime is better than a nickel; a nickel is better than a penny; so a dime is better than a penny" is fine.
  - "A penny is better than nothing; nothing is better than world peace; so a penny is better than world peace" shows that substituting words and hoping for the best fails.
- Kinds of language: natural (informal, e.g. English, German), programming (formal, e.g. Python, C++), and logical (formal). Logical languages include first-order logic (next lecture) and description logic (not covered). There is no single logic. Each has its own language, expresses different things and suits different purposes.
- Three ingredients: **syntax** (the set of valid formulas, like sentences), **semantics** (the meaning of formulas) and **inference rules** (derive new formulas from old ones).
- Syntax vs semantics: `2 + 3` and `3 + 2` have different syntax but the same semantics (5). `3 / 2` has the same syntax but different semantics, 1 in Python 2.7 and 1.5 in Python 3. The meaning is not contained in the string.
- Plan: develop syntax, then semantics relative to syntax, then inference rules relative to semantics. Propositional logic is the vehicle for general concepts such as entailment and soundness, which matter more than the logic itself.

### Propositional Logic Syntax [08:30–12:00]
- **Propositional symbols** (atomic formulas) are arbitrary identifiers such as $P$, $Q$, Rain, Wet. They carry no meaning yet and could just as well be called foo and bar.
- **Connectives** $\neg,\wedge,\vee,\rightarrow,\leftrightarrow$ (not, and, or, implies, bidirectional implication/equivalence). If $f$ and $g$ are formulas, so are $\neg f$, $f\wedge g$, $f\vee g$, $f\rightarrow g$ and $f\leftrightarrow g$. Nothing else is a formula, so the set is defined recursively.
- Valid examples: $P$, $\neg P$, $\neg P\vee Q$, $P\rightarrow(Q\vee\neg P)$. Invalid in propositional logic: $P\,\neg Q$ (no connective), $P+Q$ (plus is not a connective), and $P(A)\vee Q(B)$ (predicates with arguments belong to other logics).
- In the code the formulas are Z3 expression trees (`Bool`, `Not`, `And`, `Or`, `Implies`).

### Models and the Interpretation Function [12:00–21:30]
- Terminology clash: a **model** in logic is not an ML model. A model $w$ (also "world") is an assignment of truth values to the propositional symbols and represents one state of the world. With symbols $A,B,C$ there are $2^3=8$ models, and all models together are all the ways the world could be.
- The **interpretation function** $\mathcal{I}(f,w)\in\{0,1\}$ connects a formula (syntax) to a model (semantics). It is defined recursively over the formula tree:
  - symbol: look up $w(A)$
  - $\neg g$: $1-\mathcal{I}(g,w)$
  - $g\wedge h$: both true; $g\vee h$: at least one true
  - $g\rightarrow h$: $\neg\mathcal{I}(g,w)\vee\mathcal{I}(h,w)$
  - $g\leftrightarrow h$: $\mathcal{I}(g,w)=\mathcal{I}(h,w)$
- Worked example: $f=(\neg A\wedge B)\leftrightarrow C$ with $w=\{A{=}1,B{=}1,C{=}0\}$. $\neg A=0$, then $0\wedge1=0$, and $C=0$, so both sides equal 0 and the result is true (1). The code walks this tree by recursion, much as a compiler would evaluate an expression. Any language with its own symbols plus its own interpretation function is a logic.

### Models of a Formula and Knowledge Bases [21:30–31:00]
- The meaning of a formula is its set of models: $M(f)=\{w:\mathcal{I}(f,w)=1\}$. Think of $f$ as the sentence "it is raining or wet", whose meaning is the set of worlds where the sentence holds.
- Example with Rain and Wet (4 models total): $M(\text{Rain}\vee\text{Wet})$ has three models (wet only, rain only, both). $M(\text{Rain}\wedge\text{Wet})$ is a singleton. A small formula **compactly** represents a potentially huge set. With 100 symbols there are $2^{100}$ models, and a simple formula can denote trillions of them. The code enumerates all assignments and filters by $\mathcal{I}$.
- A **knowledge base** is a set of formulas, a list of facts that grows over time. It is itself only syntax. $M(KB)$ is the set of models satisfying every formula, the possible worlds consistent with what we know.
- Example: $KB=\{\text{Rain},\ \text{Rain}\rightarrow\text{Wet}\}$. $M(\text{Rain})$ has two models, $M(\text{Rain}\rightarrow\text{Wet})$ excludes only (rain, not wet), and the intersection is the single model Rain=1, Wet=1. Equivalently, a KB is the conjunction $\text{Rain}\wedge(\text{Rain}\rightarrow\text{Wet})$ of its formulas.

### Entailment, Contradiction, Contingency [31:00–41:00]
- Adding a formula gives $KB\subseteq KB\cup\{f\}$ but $M(KB\cup\{f\})\subseteq M(KB)$. A large $M(KB)$ means high uncertainty, and each fact is a constraint that narrows it. The question is how much it shrinks.
- **Entailment** ($KB\models f$): $M(KB\cup\{f\})=M(KB)$. $f$ adds no information and is true in every world consistent with KB. Example: $\{\text{Rain},\text{Rain}\rightarrow\text{Wet}\}\models\text{Rain}$.
- **Contradiction**: $M(KB\cup\{f\})=\emptyset$. No world satisfies both. Example: $KB=\{\text{Rain},\text{Wet}\}$ with $f=\neg\text{Wet}$.
- **Contingency**: $\emptyset\ne M(KB\cup\{f\})\ne M(KB)$. The set shrinks but not completely. Example: $KB=\{\text{Rain}\}$ with $f=\text{Wet}$.
- Relationship: KB contradicts $f$ iff $KB\models\neg f$ (the models of $\neg f$ are everything outside $M(f)$).
- Q&A: when there is a contradiction, the logic is not opinionated about who is at fault, the KB or $f$.

### Ask and Tell [41:00–57:00]
- Both operations compare $M(KB)$ with $M(KB\cup\{f\})$ and differ only in the reply and whether the KB is updated:

| Relationship | Ask[f] | Tell[f] |
|---|---|---|
| Entailment | Yes | "I already knew that" |
| Contradiction | No | "I don't buy that" |
| Contingency | I don't know | "I learned something new" (add $f$ to KB) |

- Ask examples: $KB=\{\text{Rain},\text{Wet}\}$, ask Rain$\vee$Wet gives yes. $KB=\{\text{Wet},\neg\text{Rain}\}$, ask Rain gives no. $KB=\{\text{Rain}\}$, ask Wet gives I don't know. The query is pretended to be added to the KB to see what changes, and the KB is assumed correct.
- Tell accepting a fact does not make it true. Anything not contradicting the KB is "new", so you could tell an empty KB that 1+3=5. The instructor compares this to how fiction works, where you just create a world.
- Q&A on contradictions: Tell assumes the KB is correct. Repairing a contradictory KB is hard because it is unclear which facts to drop, and several choices may exist. A practical interface would surface the small conflicting set of formulas to the user. The instructor compares this to failing tests, where either the code or the test may be wrong.
- Q&A on time: logic is monotonic, so facts can only shrink the set of models, and there is no notion of an outdated fact. Probabilities are not monotonic, since a probability can move up or down. Ask and Tell are separate for interface reasons, not algorithmic ones.

### Connection to Bayesian Networks [51:25–57:06]
- Translation: random variables are propositional symbols, assignments (rows of the joint table) are models, evidence is the KB, and the query is what you Ask about. So $P(\text{Rain}\mid\text{Wet}=1)$ corresponds to Tell[Wet]; Ask[Rain].
- Differences: (1) in Bayesian networks, evidence and queries are simple assignments such as variable = value. In logic they are arbitrary formulas, for example "rain or snow", which a Bayesian network can express only by adding a separate variable. (2) Bayesian networks carry probabilities. The joint distribution is a distribution over models.
- Probabilistic generalization: $P(KB)=\sum_{w\in M(KB)}P(W=w)$ and $P(f\mid KB)=P(KB\cup\{f\})/P(KB)$. In the lecture's joint table over Rain and Wet, the two models with Rain=1 sum to 0.4, which is $P(\text{Rain})$. The result is a number in $[0,1]$ that generalizes yes, no and I don't know, for example "90% chance". A line of work on probabilistic logics exists but is out of scope.

### Satisfiability and Model Checking [57:06–01:03:43]
- Enumerating models is exponentially large, so reduce everything to one operation. $KB$ is **satisfiable** iff $M(KB)\neq\emptyset$.
- Algorithm with two calls:
  1. If $KB\cup\{\neg f\}$ is unsatisfiable, return entailment (proof by contradiction: assume $\neg f$, derive an impossibility).
  2. Else, if $KB\cup\{f\}$ is unsatisfiable, return contradiction.
  3. Else return contingency.
- Two calls are needed because satisfiability returns one bit but there are three outcomes.
- **Model checking** is the task of deciding whether a KB is satisfiable. The code uses Z3 (an SMT solver, to be explained next time). `solver.add(f)` for each formula, then `solver.check()` returns `sat`, and `solver.model()` gives a witness model (an existence proof), here Rain=1, Wet=1.
- SAT solving is NP-complete in the worst case, but decades of heuristics let solvers handle thousands to hundreds of thousands of variables. The slide notes name DPLL (exhaustive search) and conflict-driven clause learning (CDCL), which are out of scope here.

### Inference Rules, Soundness and Completeness [01:03:43–01:13:16]
- Back to the opening problem: humans manipulate symbols rather than enumerate worlds. An **inference rule** takes premises $f_1,\dots,f_n$ and yields a conclusion $g$, written $f_1,\dots,f_n\vdash g$. Rules operate on syntax, not semantics.
- **Modus ponens**: $p,\ p\rightarrow q\vdash q$, for example Rain, Rain$\rightarrow$Wet $\vdash$ Wet. The turnstile $\vdash$ (one bar) means proves, and $\models$ (two bars) means entails.
- **Forward inference**:
```
repeat until KB stops changing:
    pick formulas f_1..f_n in KB
    if a rule f_1..f_n |- g matches: add g to KB
```
  $KB\vdash f$ if $f$ is eventually added. Example: Rain, Rain$\rightarrow$Wet, Wet$\rightarrow$Slippery gives Wet and then Slippery. Some formulas are never derived, either because they are false or because the rules are too weak.
- The glass analogy: the glass is the set of true formulas $\{f:KB\models f\}$ and derivation fills it with water.
  - **Soundness**: $\{f:KB\vdash f\}\subseteq\{f:KB\models f\}$. You never pour outside the glass, but it may not be full.
  - **Completeness**: $\{f:KB\models f\}\subseteq\{f:KB\vdash f\}$. The glass is full, but some water might have spilled outside.
  - Ideal: "the truth, the whole truth, and nothing but the truth". Soundness is nothing but the truth, and completeness is the whole truth.
- Checking a rule semantically: modus ponens is sound because $M(p)\cap M(p\rightarrow q)\subseteq M(q)$. The reverse rule, from $q$ and $p\rightarrow q$ conclude $p$, is unsound: the intersection of $M(\text{Wet})$ and $M(\text{Rain}\rightarrow\text{Wet})$ is not a subset of $M(\text{Rain})$, so it is invalid reasoning.
- These notions apply to any logic, not only propositional logic. Next lecture moves to first-order logic.

## Notable Quotes
- "Logic provides this one strength, which I think is sort of irreplaceable, and that's expressivity in a compact way." [03:21]
- "There's something that's not contained in a string 3 divided by 2 that gives the sentence some life." [07:56]
- "You can think about KB as representing a set of constraints on the set of possible worlds. And the more constraints you have, the more constrained your space and the smaller your set of models." [30:45]
- "Ideally, you want the truth, the whole truth, and nothing but the truth. And soundness, it says you get nothing but the truth, and completeness is that you have the whole truth." [01:11:03]

## Concepts Introduced
- [[Propositional Logic]] — simplest logic: symbols plus connectives, defined recursively
- [[Syntax and Semantics]] — valid formulas versus their meaning
- [[Logical Model]] — a truth assignment representing one state of the world
- [[Interpretation Function]] — recursive evaluation of a formula in a model
- [[Knowledge Base]] — a set of formulas whose models are the worlds consistent with it
- [[Entailment]] — adding $f$ to KB leaves its models unchanged
- [[Contradiction]] — adding $f$ to KB leaves no models
- [[Contingency]] — adding $f$ to KB shrinks the models partially
- [[Ask and Tell]] — query and update operations on a KB
- [[Satisfiability]] — whether a KB has at least one model
- [[Model Checking]] — deciding satisfiability, e.g. with Z3 or a SAT solver
- [[Modus Ponens]] — from $p$ and $p\rightarrow q$ derive $q$
- [[Forward Inference]] — apply rules until the KB stops changing
- [[Soundness and Completeness]] — derivation yields only truths and yields all truths

## Connections to Other Lectures
- **Lecture 12-14 (Bayesian Networks):** random variables, assignments, evidence and queries map to symbols, models, KB and Ask. Probabilistic inference is the numerical generalization of entailment.
- **Lecture 05-06 (Search):** the opening contrast between enumerating solutions and symbolic manipulation. Model checking is search over truth assignments, and SAT solvers are heavily optimized search.
- **Lecture 16 (Logic II):** first-order logic adds predicates and quantifiers, and the instructor said he might explain what an SMT solver (Z3) is next time.
- **Lecture 17 (Language Models):** natural language slipperiness contrasts with formal expressivity.
- **Other courses:** cme295 (LLMs): the natural-language versus formal-language contrast at the start bears on language-model reasoning.

## Open Questions
- When a Tell contradicts the KB, how should the system decide which facts to retract, since several repairs may be possible?
- Can probabilistic and logical languages be combined without losing the efficiency of SAT-style inference?
- Since SAT is NP-complete, which instance structures are easy in practice, and why do CDCL heuristics work so well?
- How should a knowledge base handle facts that go stale, given that classical logic is monotonic?
