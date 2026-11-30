---
type: Lecture Notes
title: "Logic II"
course: CS221 Artificial Intelligence
university: Stanford
lecture_id: "16"
video: https://youtube.com/watch?v=x9Mbqu06OVo
slide_url: https://stanford-cs221.github.io/autumn2025-lectures/?trace=first_order_logic
tags: [logic, first-order-logic, knowledge-representation, quantifiers, unification, modus-ponens, propositionalization, inference]
timestamp: 2025-11-12T00:00:00Z
---

# Logic II

**Course:** CS221 Artificial Intelligence: Principles and Techniques (Autumn 2025)
**Video:** [YouTube](https://youtube.com/watch?v=x9Mbqu06OVo)
**Lecture material:** [First-order logic (executable lecture)](https://stanford-cs221.github.io/autumn2025-lectures/?trace=first_order_logic)

## TL;DR
Propositional logic is too clunky to say "all students know arithmetic" or to state Goldbach's conjecture, because every fact needs its own symbol. First-order logic fixes this by adding objects, functions, predicates, variables and quantifiers (a "for loop over objects"). The lecture follows the syntax, semantics, inference recipe. Terms denote objects and formulas denote truth values. A model is a domain of objects plus an interpretation that maps symbols into the domain, and formulas are interpreted recursively. Inference works in two ways. Under unique names and domain closure the knowledge base can be propositionalized. Otherwise, for definite clauses, modus ponens extended with substitution and unification is sound but not complete. The lecture ends with translating English into first-order logic and with the limits of first-order logic.

## Key Takeaways
- **Logic is syntax + semantics + inference rules.** Symbols are manipulated by rules, an interpretation function gives them meaning, and soundness ("nothing but the truth") and completeness ("the whole truth") connect the two.
- **Terms denote objects, formulas denote truth values.** Constants, variables and functions build terms. Predicates applied to terms give atomic formulas, which connectives and quantifiers combine. Keeping the two sorts apart is the main syntactic discipline, and `Knows(Student, arithmetic)` is ill-formed.
- **A first-order model is a domain plus an interpretation.** Assigning truth values directly to atomic formulas fails because functions give infinitely many atoms and different terms can name the same object. A layer of indirection through a domain of objects fixes both problems.
- **Propositionalization works only under strong assumptions.** With unique names (each object has at most one constant) and domain closure (at least one constant), $\forall$ becomes a big $\wedge$ and $\exists$ a big $\vee$. Then first-order logic is only syntactic sugar for propositional logic.
- **Modus ponens needs substitution and unification.** On definite clauses, exact-match modus ponens cannot fire on `Takes(alice, cs221)` against `Takes(x, y)`. Unification finds a substitution $\theta$ that makes them equal. The rule stays sound but is not complete, and resolution is needed for completeness.
- **Pair $\forall$ with $\rightarrow$ and $\exists$ with $\wedge$.** The reverse pairings almost always say something unintended.
- **First-order logic is still limited.** It quantifies only over individual objects, so "70% of students know machine learning" needs higher-order logic.

## Detailed Notes

### Motivating Example: Inference in a Knowledge Base [00:00–04:01]
- The instructor builds a knowledge base in English alongside first-order logic: `Student(alice)`, `From(alice, phoenix)`, `Hot(phoenix) ∧ City(phoenix)`, $\forall x.\,Student(x)\rightarrow Person(x)$, $\forall x.\,City(x)\rightarrow Place(x)$, and the propositional fact $Snowing\rightarrow Cold$. First-order logic is a superset, so propositional formulas are allowed.
- Q: is it snowing? Answer: don't know.
- Add: a person from a hot place, when it snows, is not happy: $\forall x,y.\,Person(x)\wedge From(x,y)\wedge Hot(y)\wedge Place(y)\wedge Snowing\rightarrow\neg Happy(x)$. Still don't know.
- Add `Happy(alice)`. Now the answer is **no**: Alice is a person from the hot place Phoenix, so snowing would make her unhappy. In the lecture code, `ask` reduces to satisfiability with the Z3 solver. It answers "Yes" if KB $\wedge\neg f$ is unsatisfiable, "No" if KB $\wedge f$ is unsatisfiable, and "I don't know" otherwise.
- Goals: represent arbitrary statements about the world and reason about them coherently. The instructor notes first-order logic cannot cover every sentence, but it goes far.

### Review of Logic [04:01–13:25]
- A logic needs syntax (valid formulas), semantics (an interpretation function from formula and model to truth), and inference rules (operating purely on symbols).
- Propositional logic: symbols (Rain, Wet) combined recursively with $\wedge,\vee,\neg,\rightarrow,\leftrightarrow$. A model (a world) assigns truth values. $M(f)$ is the set of models satisfying $f$.
- Knowledge base (KB) is a set of formulas, and $M(KB)$ is the intersection of the models of its members. Adding $f$ gives three cases: entailment ($M(KB)=M(KB\cup\{f\})$, $f$ adds no information), contradiction ($M(KB\cup\{f\})=\emptyset$), contingency (neither). `Ask` checks entailment and `Tell` adds $f$ only if it is contingent.
- Everything reduces to satisfiability ($M(KB)\neq\emptyset$), and model checking decides it. Entailment, contradiction and contingency take two satisfiability calls (add $f$, add $\neg f$).
- Inference rules, e.g. modus ponens $p,\ p\rightarrow q\ \vdash\ q$. $KB\vdash f$ is a syntactic notion (derivable) and $KB\models f$ is semantic (entailed). **Soundness**: $KB\vdash f\Rightarrow KB\models f$. **Completeness**: $KB\models f\Rightarrow KB\vdash f$. The instructor's glass analogy: soundness means adding water never leaves the glass of truth, and completeness means the glass gets filled.

### Why Propositional Logic Is Not Enough [13:25–16:46]
- "Alice and Bob both know arithmetic" can be written with two symbols (AliceKnowsArithmetic, BobKnowsArithmetic) joined by $\wedge$.
- "All students know arithmetic" needs one implication per student, so a thousand students means a huge formula. "Every even integer greater than two is a sum of two primes" would need a symbol for every integer.
- Missing: (1) **objects and predicates**, since AliceKnowsArithmetic is monolithic although it has structure (Alice, knows, arithmetic), and (2) **quantifiers and variables**. The instructor compares this to programming without for loops. Logic should express complicated facts compactly, as natural language does.

### First-Order Logic Syntax [16:46–26:01]
- In propositional logic formulas denote truth values. First-order logic adds **terms**, which denote objects.
- **Terms**: constants (`alice`, `arithmetic`), variables (`x`, `y`), and functions applied to terms (`father(alice)`, `add(x, y)`, `father(father(alice))`). Functions take zero or more terms and return a term, built recursively.
- **Formulas**: atomic formulas are predicates applied to terms. `Snowing` is 0-ary, `Student` unary, `Knows` binary, so `Knows(x, arithmetic)` is an atomic formula. Connectives work as before (`Student(x) → Knows(x, arithmetic)`). Quantifiers $\forall x$ and $\exists x$ apply to formulas.
- Non-formulas: `father(x)` (a term), `Knows(Student, arithmetic)` (`Student` is a predicate, not a term), and any function applied to a formula (arguments must be terms, and the outermost expression of a formula must return a Boolean).
- Convention: lowercase for terms, uppercase for formulas (predicates). It is only a convention.
- Q&A: can a function return a function? Not in first-order logic. It is far more restricted than Python, which makes computation easier but expressiveness lower. The common mistake is writing `Knows(Student, arithmetic)` for "students know arithmetic".

### First-Order Logic Semantics [26:01–45:03]
- **Attempt 1**: a model assigns truth values to atomic formulas (`Student(alice)`, `Knows(alice, arithmetic)`). Problem 1: functions give infinitely many atomic formulas (`father(father(father(alice)))`, ...), so a model would need infinitely many values. Problem 2: `father(alice)` and `bob` might denote the same object, yet the model could set `Knows(father(alice), arithmetic)` true and `Knows(bob, arithmetic)` false, with no coherence between terms.
- **Attempt 2** (layer of indirection): a **domain** is a set of objects (`o1, o2, o3`). An **interpretation** maps constants to domain objects (`alice→o1, bob→o2, arithmetic→o3`), functions to maps on objects (`father: o1→o2`), and predicates to truth tables over objects (`Knows(o1,o3)=T`, `Knows(o2,o3)=F`, `Student(o1)=T`, all else false). The **model** is (domain, interpretation). It is a mathematical object, usually only partially instantiated, lazily, in practice.
- Graph view: objects are nodes, constants are labels pointing at nodes (several constants may point at one node, e.g. an added "Robert"), unary predicates mark subsets of nodes, and binary predicates are edges. Knowledge graphs have roots in this.
- **Interpreting formulas** recursively, $\mathcal{I}(f,w)$ with a substitution (variable to object):
  - Atomic $P(t_1,\dots,t_n)$: interpret each term to an object, then look up $P$'s truth table in $w$. `Knows(alice, arithmetic)`: `alice→o1`, `arithmetic→o3`, table entry `(o1,o3)=T`.
  - $\neg,\wedge,\vee,\rightarrow$: interpret the parts and combine, as in propositional logic.
  - $\forall x.\,g$: bind $x$ to each domain object in turn and require $g$ true for all. $\exists x.\,g$ requires at least one.
  - `interpret_term`: a variable looks up the substitution, a constant looks up the constant map, and a function application recurses on its arguments and looks up the function table.
- Example: $\forall x.\,Knows(x,arithmetic)$ is false in this model because `o2` does not know arithmetic.
- Q&A: connectives are handled differently from predicates because the arguments of a predicate are terms (returning objects), not formulas (returning Booleans). The Boolean comes from the lookup in $w$.

### Propositionalization [45:03–49:05]
- Inference reduces to satisfiability and model checking. First-order logic is more powerful than propositional logic, so it cannot always reduce, but it can under two assumptions about the model.
- **Unique names**: each object corresponds to at most one constant (rules out two constants like John and Bob mapping to `o1`). **Domain closure**: each object corresponds to at least one constant (rules out an unnamed `o2`). Together, objects and constants are one-to-one.
- Then **propositionalize**: each atom becomes a monolithic symbol (`StudentAlice`, `KnowsBobArithmetic`), $\forall x.\,g(x)$ becomes a conjunction of $g$ over all constants, and $\exists x.\,g(x)$ a disjunction. Example KB: `StudentAlice, StudentBob`, $(StudentAlice\rightarrow KnowsAliceArithmetic)\wedge(StudentBob\rightarrow KnowsBobArithmetic)$, and the disjunction for the $\exists$ formula.
- Any propositional technique from last lecture (e.g. model checking) applies. In this regime first-order logic has the same expressivity and is just easier to read and write.

### Modus Ponens, Substitution and Unification [49:05–1:07:17]
- Modus ponens works on **definite clauses**: $\forall x_1\dots x_n.\ (a_1\wedge\dots\wedge a_k)\rightarrow b$ with all $a_i,b$ atomic. Example: $\forall x,y,z.\ Takes(x,y)\wedge Covers(y,z)\rightarrow Knows(x,z)$. Disjunctions and $\exists$ are excluded, since $\exists$ is a compact $\vee$ and $\forall$ a compact $\wedge$.
- **Attempt 1** (exact match): from $a_1,\dots,a_k$ and the clause, derive $b$. It fails: with `Takes(alice, cs221)`, `Covers(cs221, logic)` we want `Knows(alice, logic)`, but `Takes(alice, cs221)` is not syntactically `Takes(x, y)`. The clause is really a rule template (any $x,y,z$), so we must instantiate it.
- **Substitution** $\theta$: search and replace variables in a formula, recursively. `Knows(x,y)` with $\{x\mapsto alice, y\mapsto cs221\}$ gives `Knows(alice, cs221)`. The right-hand side can itself be a variable (`Knows(alice, z)`).
- **Unification**: find a substitution making two formulas equal, or fail. Only variables may be replaced, never constants. `unify(Knows(x,y), Knows(alice,bob))` gives $\{x\mapsto alice, y\mapsto bob\}$. `unify(Knows(alice,y), Knows(x,z))` gives $x\mapsto alice, y\mapsto z$. `unify(Knows(alice,y), Knows(bob,z))` fails (None). Different predicate symbols also fail.
- **Attempt 2**: from $a_1',\dots,a_k'$ and the clause, with $\theta=\text{unify}(a_1'\wedge\dots\wedge a_k',\ a_1\wedge\dots\wedge a_k)$, derive $\text{substitute}(b,\theta)$. Worked example: $\theta=\{x\mapsto alice, y\mapsto cs221, z\mapsto logic\}$ yields `Knows(alice, logic)`.
- **Complexity**: each application produces an atomic formula. Without functions there are at most $|\text{constants}|^{\text{max arity}}$ atoms (10 constants, arity 2 gives 100). With functions it can be infinite (`Knows(father(alice), logic)`, ...), e.g. a rule "if $x$ knows logic then `father(x)` knows logic".
- **Properties**: sound but **not complete**. Some entailed formulas, notably ones involving disjunction, cannot be derived. Completeness needs the **resolution** rule, which the instructor skips (covered in previous lectures).

### Natural Language to First-Order Logic [1:07:17–1:12:41]
- Alice and Bob know arithmetic: $Knows(alice,arithmetic)\wedge Knows(bob,arithmetic)$.
- All students know arithmetic: $\forall x.\,Student(x)\rightarrow Knows(x,arithmetic)$. Some student does: $\exists x.\,Student(x)\wedge Knows(x,arithmetic)$.
- Rule of thumb ("99% of the time"): **$\forall$ with $\rightarrow$, $\exists$ with $\wedge$**. $\forall x.\,Student(x)\wedge Knows(x,arithmetic)$ claims every object is a student who knows arithmetic. $\exists x.\,Student(x)\rightarrow Knows(x,arithmetic)$ is true if any non-student exists.
- Some course every student has taken: $\exists x.\,Course(x)\wedge\forall y.\,(Student(y)\rightarrow Takes(y,x))$.
- Goldbach's conjecture: $\forall x.\,(Even(x)\wedge GreaterThan(x,two))\rightarrow\exists y,z.\,Prime(y)\wedge Prime(z)\wedge add(y,z)=x$.
- Student takes a course covering a concept: $\forall x,y,z.\,Student(x)\wedge Takes(x,y)\wedge Course(y)\wedge Covers(y,z)\wedge Concept(z)\rightarrow Knows(x,z)$. This one is a definite clause, so modus ponens applies. The $\exists$ examples are not definite clauses. Translation takes practice, much like turning informal specs into code, and part of the assignment involves it.

### Summary and Beyond First-Order Logic [1:12:41–1:15:30]
- Recap: terms denote objects, functions derive objects, predicates return Booleans, quantifiers act like for loops over objects, semantics come from the interpretation function. Inference options: propositionalize (unique names and domain closure), run modus ponens with substitution and unification (definite clauses), or use resolution for completeness.
- Higher-order logics express more. "70% of students know machine learning" cannot be written in first-order logic, which quantifies over individual elements and not over sets. The instructor ties this to the earlier answer that functions cannot return functions.
- Next: language models and AI in society (final three lectures, then a fireside chat).

## Notable Quotes
- "Imagine like any sentence you can write down, we want to be able to do reasoning with it." [03:45]
- "In programming, this is kind of like trying to program without for loops." [16:19]
- "You want soundness, which is nothing but the truth, and completeness, which is the whole truth." [13:08]
- "Unification is basically generalized equality." [58:31]
- "Just remember for all implication exists and you'll be fine." [1:09:49]

## Concepts Introduced
- [[First-Order Logic]] — logic with objects, functions, predicates, variables and quantifiers
- [[Term]] — syntactic expression (constant, variable, function application) that denotes an object
- [[Predicate]] — symbol taking terms and returning true or false, forming atomic formulas
- [[Universal and Existential Quantifiers]] — $\forall$ and $\exists$, compact conjunction and disjunction over objects
- [[First-Order Model]] — a domain of objects plus an interpretation mapping symbols into it
- [[Interpretation Function]] — recursive map from formula and model (with substitution) to a truth value
- [[Unique Names and Domain Closure]] — one-to-one correspondence between constants and objects
- [[Propositionalization]] — reducing a first-order KB to propositional logic by instantiating quantifiers
- [[Definite Clause]] — $\forall \vec{x}.\,(a_1\wedge\dots\wedge a_k)\rightarrow b$ with atomic components, no disjunction
- [[Substitution]] — search-and-replace of variables by terms in a formula
- [[Unification]] — finding a substitution that makes two formulas equal, or failing
- [[Modus Ponens]] — derivation rule, here lifted with unification to first-order definite clauses
- [[Soundness and Completeness]] — derivations imply entailment, and entailment implies derivability
- [[Higher-Order Logic]] — logics that quantify over sets or predicates, e.g. "70% of students"

## Connections to Other Lectures
- **Lecture 15 (Logic I):** propositional logic, model checking, entailment, soundness and completeness, and resolution are reused here. First-order logic is built on and sometimes reduced back to them.
- **Lectures 12-14 (Bayesian Networks):** probabilistic models give uncertain beliefs over variables, while logic gives hard constraints on possible worlds. A model here is again a "possible world".
- **Lectures 5-6 (Search):** inference by modus ponens is a search over derivations, and the number of derivable atoms can blow up with functions.
- **Lecture 17 (Language Models):** the translation of natural language to logic contrasts with learned, statistical representations of meaning.
- **Other courses:** cme295 (transformers/LLMs) and cs336 (LMs from scratch) pursue the same goal of representing and reasoning about language with learned models instead of symbols.

## Open Questions
- Can a sound inference engine for first-order logic also stay efficient, given that modus ponens can generate infinitely many atoms once functions are present?
- How should one reason when unique names or domain closure fail, which is the common case for real-world knowledge bases?
- Resolution gives completeness but was skipped here. How does it relate to unification in practice?
- How can statements like "70% of students know machine learning" be captured with higher-order or probabilistic logics?
- How do logical knowledge bases and knowledge graphs combine with language models, which represent knowledge implicitly?
