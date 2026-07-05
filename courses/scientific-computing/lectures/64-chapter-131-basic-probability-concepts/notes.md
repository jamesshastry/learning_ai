---
type: Lecture Notes
title: "Basic Probability Concepts for Data Analysis"
course: scientific-computing Beginning Scientific Computing
university: University of Washington
lecture_id: "64"
video: https://youtube.com/watch?v=bEuGUCa0MAs
tags: [probability, sample-space, events, probability-axioms, conditional-probability, independence, bayes-theorem]
timestamp: 2026-07-05T00:00:00Z
---

# Basic Probability Concepts for Data Analysis

**Course:** Beginning Scientific Computing
**Video:** [YouTube](https://youtube.com/watch?v=bEuGUCa0MAs)

## TL;DR
This lecture opens the data-analysis part of the book by laying down foundational probability concepts needed to reason about data. It introduces the sample space (the set of all possible outcomes), events (subsets of the sample space), and the operations of union and intersection, then defines probability as a value between 0 and 1 with its basic properties. It builds up to conditional probability, independence, and Bayes' theorem, all of which underpin later probabilistic methods in machine learning.

## Key Takeaways
- The sample space S is the set of all possible outcomes of an experiment (e.g., heads/tails for a coin, 1-6 for a die); outcomes can be discrete (dice, coins) or a continuum (temperature).
- An event is a specific subset of outcomes living inside the sample space — it need not span the whole space (e.g., "getting an even number" on a die is the event {2, 4, 6}).
- The union of two events combines them, while the intersection is their overlap; events with no intersection are mutually exclusive (and, when unrelated, called independent).
- Probability P takes a value between 0 and 1, where the probability of the sample space happening is 1, and for mutually exclusive events the probability of their union is the sum of their probabilities.
- For a fair coin or fair die every outcome is equally likely (1/2 per coin side, 1/6 per die face), and independent events multiply (two heads has probability 1/4).
- The general union formula is P(E1 ∪ E2) = P(E1) + P(E2) − P(E1 ∩ E2), subtracting the intersection to avoid double-counting.
- Conditional probability P(E2 | E1) = P(E2 ∩ E1) / P(E1) measures the probability of E2 given E1 occurred; knowing information (e.g., at least one head) changes the outcome (two heads becomes 1/3 instead of 1/4).
- Events are independent when P(E1 ∩ E2) = P(E1)·P(E2) and P(E2 | E1) = P(E2); this and conditional probability lead to Bayes' theorem, a foundational tool for probabilistic machine learning.

## Detailed Notes

### Motivation and the Sample Space [00:08-03:35]
The lecture begins the third part of the book, on data analysis methods, noting that basic probability concepts such as mean and variance have broad implications for how data is examined and will be covered over the next three lectures [00:08]. The first concept is the sample space S, defined as the set of all possible outcomes [00:51]. Examples include a coin flip giving heads or tails, and physical processes like fluid flow having a finite set of possible outcomes — you cannot include outcomes that are in fact impossible [00:57]. Flipping two coins yields four outcomes (HH, HT, TH, TT) by treating the coins as distinct [02:00], and a die toss yields one through six [02:26]. These are discrete sample spaces — you cannot roll a 3.5 — but variables such as temperature form a continuum (e.g., 50.5832°), so a sample space can be discrete or continuous [02:38].

### Events as Subsets of the Sample Space [03:35-05:02]
Within a sample space there are events, which are specific sets of outcomes sitting inside the sample space; an event need not span the whole space but lives within it [03:35]. Flipping a coin, "getting a heads" is an event that is half of the sample space [04:00]. Flipping two coins, "getting a heads on the first coin" is the event {HH, HT} [04:18]. For a die, "getting an even number" is the event {2, 4, 6} [04:35]. An event can equal the whole state space (e.g., getting one through six), but often it is a proper subset [04:48].

### Union and Intersection of Events [05:02-07:34]
Two important concepts are the intersection and union of events. Within the total sample space S, events occupy fractions of the space, and two events can overlap; the overlap region is the intersection while the two together form the union [05:02]. When two events are completely separate with no intersection, they are often said to be independent [05:39]. For a single coin, event one = heads and event two = tails: their union is heads-or-tails, which is the whole sample space, and their intersection is zero because a coin cannot be heads and tails simultaneously [06:10]. For a die, event one = {1, 3, 5} and event two = {1, 2, 3} have intersection {1, 3} [06:59]. These concepts will matter for building up ideas like Bayesian estimation [07:20].

### Defining Probability and Its Properties [07:34-11:03]
Once events and the sample space are established, we define the probability of an event using P, a value between 0 and 1; multiplying by 100 gives a percentage, so 1 is 100% and 0 is 0% [07:34]. Two properties follow: the probability of the event happening within the sample space is 1, since an event must live in the sample space [08:20]; and for a sequence of mutually exclusive events (pairwise intersection zero), the probability of their union is the sum of their individual probabilities [08:44]. For a fair coin, heads and tails are 50/50 (each 1/2); the word "fair" means all outcomes are equally likely [09:21]. Flipping two coins, the probability of both heads is (1/2)(1/2) = 1/4 [09:56]. For a fair die each face has probability 1/6, and the probability of an odd number is the sum P(1) + P(3) + P(5) = 3 × 1/6 = 1/2 [10:16].

### The Union Formula with Intersections [11:03-12:42]
More formally, the probability of the union of E1 and E2 is P(E1) + P(E2) − P(E1 ∩ E2); the intersection is subtracted because otherwise it is double-counted, appearing in both P(E1) and P(E2) [11:03]. Applying this to two coin flips with event one = heads on the first coin and event two = heads on the second coin: P(E1) = 1/2, P(E2) = 1/2, and the intersection (both heads) occurs one in four times, so the union is 1/2 + 1/2 − 1/4 = 3/4 [11:44].

### Conditional Probability [12:42-15:26]
Conditional probability, written with a bar as P(E2 | E1), asks the probability of E2 happening given that event E1 happened, and equals P(E2 ∩ E1) / P(E1) [12:42]. This is central to much later machine learning, e.g., the probability of tomorrow being 80° given today was 80° versus given today was 20° yields very different outcomes [13:20]. As an example with two coin flips, event one = at least one heads and event two = two heads: P(at least one heads) = 3/4 (HH, HT, TH) and the intersection is HH = 1/4, so P(two heads | at least one heads) = (1/4)/(3/4) = 1/3 [13:51]. Knowing that one is already heads improves the probability of two heads from the unconditional 1/4 to 1/3 [14:58].

### Independence and Bayes' Theorem [15:26-19:54]
Two events are independent when their intersection factors as the product P(E1)·P(E2), and equivalently P(E2 | E1) = P(E2), meaning E1 has no bearing on E2 [15:26] — for example, the temperature tomorrow being 80° given that there is a dog on the street, which are unrelated [16:07]. Independent events and conditional probabilities lead to Bayes' theorem, an important framing for machine learning where predictions are conditioned on data: "given this data, what's the probability this will happen?" [16:41]. Consider mutually exclusive events E1 through EN whose union spans the sample space (e.g., heads and tails span S) [17:23]. Bayes' formula, conditioned on some new event H, gives P(EN | H) = P(H | EN)·P(EN) / Σ over all N of P(H | EN)·P(EN) [18:01]. This is valuable because the right-hand components are often easier to compute in practice — though still potentially expensive — providing an estimate when the left-hand side cannot be computed directly [18:45]. These ideas from probability theory play a foundational role in data analysis and later probabilistic machine learning methods [19:23].
