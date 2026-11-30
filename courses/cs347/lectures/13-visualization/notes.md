---
type: Lecture Notes
title: "Visualization"
course: CS 347 HCI Foundations & Frontiers
university: Stanford
lecture_id: "13"
slide_url: https://stanfordhci.github.io/cs347-fall-2026/assets/slides/13-visualization.pdf
tags: [visualization, graphical-perception, visual-encoding, data-types, uncertainty, rhetoric, charts-and-captions, accessibility, vega-lite, cognition]
timestamp: 2026-11-11T00:00:00Z
---

# Visualization

**Course:** CS 347 HCI Foundations & Frontiers
**Slides:** [PDF](https://stanfordhci.github.io/cs347-fall-2026/assets/slides/13-visualization.pdf)
**Source:** Slides only (no recording published)
**Readings:** Norman, *Things That Make Us Smart*, Ch. 3; Lee et al., "Viral Visualizations" (CHI 2021)

## TL;DR
The lecture opens Unit 5 (Cognition) by treating a visualization as a function: data of a given type is mapped by encodings onto the visual attributes of geometric marks. Which encodings work is decided by human perception, not taste. Cleveland and McGill's ranking explains, for example, why pie charts compare poorly. The second half covers research frontiers where perception meets interpretation. These are conveying uncertainty (bus-arrival distributions, quantile dot plots, standard error vs. standard deviation), how charts and captions combine, intentionally difficult charts, and visualization as rhetoric. The lecture ends with the Lee et al. paper, where COVID skeptics used the same orthodox visualization practices to argue unorthodox conclusions. Visualization is therefore not an objective process that always produces correct answers.

## Key Takeaways
- **A visualization is data + marks + visual attributes + encodings.** Marks are geometric primitives (points, lines, areas). Visual attributes (position, size, value, texture, color, orientation, shape) control how a mark looks. An encoding is the map from data fields to those attributes. Two charts of the same dataset differ only in their encodings [slides 19-27].
- **Data type decides the encoding.** Stevens' nominal, ordinal, and quantitative (interval or ratio) types support different operations. Position and size suit every type. Hue suits only nominal data, and value (gray level) suits ordered data [slides 21-33].
- **Perception is uneven.** Brightness differences of 128 vs. 130 and area differences of 10000π vs. 13924π pixels are hard to judge. The same comparison re-encoded as length (1000 vs. 1392 px) is easy. Cleveland and McGill (1984) ranked encodings by accuracy: common-scale position, then size, slope, angle, area, volume, and color hue/saturation/density. This is "why pie charts get hate" [slides 34-47].
- **The perceptual ranking carries over to touch, but the design assumptions don't.** Khalaila et al. (2025) re-ran the experiment on swell paper with 11 blind and low-vision readers and got the same ranking. Yet participants want charts built for touch, not visual charts translated to it [slide 48].
- **Showing uncertainty is hard, and readers misread it.** People over-rely on point estimates (Kay et al. 2016). Showing standard errors instead of standard deviations makes people overestimate treatment effects, even among trained experts (Hofman et al. 2020; Zhang et al. 2023) [slides 49-54].
- **Charts and text interact.** In Kim et al. (2021), 37% of readers took the chart's emphasized feature as a main takeaway when the caption pointed elsewhere, and 11% took the captioned feature. When caption and chart agreed, 57% reported the shared feature. Reading order also matters: chart-first reading is exploratory, and text-first reading is confirmatory, "akin to framing effects" [slides 55-59].
- **Visualization is rhetorical, not neutral.** Rhetoric is embedded by omission, by how uncertainty is represented, and by visual metaphor (up and right = good). It can be tuned to any goal, including a skeptic group using the rhetoric of science to "follow the data" toward its own conclusions [slides 60-63].

## Detailed Notes

### Context and Motivating Examples [slides 1-16]
- **Position in the course.** Unit 4 (Software and Tools) covered human-centered AI, programming and toolkits, and content creation. Unit 5 (Cognition) is visualization, cognitive models, and methodology. Quiz 4 covers Nov 9-16 (Content Creation through Cognitive Models), so this lecture is in scope for it.
- **Recap of last lecture.** Design principles guide content-creation tools by (1) finding principles in expert output grounded in cognition and perception, (2) turning them into algorithms, and (3) evaluating them in user studies. Today's agenda is data, marks, visual attributes and encodings; then graphical perception; then frontiers of visualization research.
- **Anscombe's Quartet (1973).** Four datasets (Sets A-D) share the same summary statistics: mean X = 9.0 (σ = 3.317), mean Y = 7.5 (σ = 2.03), regression Y = 3 + 0.5X, and R² = 0.67. Plotting them shows very different structures. Summary statistics hide structure that a picture exposes.
- **Historical design principles.** Playfair (1786) shades the area between the export and import lines to highlight the difference. Minard (1869) uses flow-diagram width to show Napoleon's army shrinking. Each pairs an important piece of information with a design principle.
- **A failure case.** The FAIR Foundation's "Estimated 2005 NIH Research Budget per Death" pie chart emphasizes part-to-whole. The user's task, though, is to compare diseases, which is hard to do by comparing slice angles or areas.
- **What is visualization?** The slides quote three definitions: "transformation of the symbolic into the geometric" (McCormick et al. 1987); Bertin's (1967) "finding the artificial memory that best supports our natural means of perception"; and Card, Mackinlay, and Shneiderman's (1999) "the use of computer-generated, interactive, visual representations of data to amplify cognition."

### Anatomy of a Visualization [slides 17-20]
- The question posed is what unifies and describes visualizations. Vega-Lite examples (Heer 2021) show one dataset in several forms, and the slide asks what precisely makes them different.
- The answer is four elements. **Data** is the information. **Marks** are geometric primitives. **Visual attributes** are transformations of marks, such as size. **Encodings** are functions from data onto marks and visual variables.

### Data Types [slides 21-24]
- **Stevens (1946) scales.** Nominal data are category labels with no order, such as apples and oranges; the operations are = and ≠. Ordinal data are ordered without a notion of distance, such as freshman through senior; they add <, >, ≤, ≥. Quantitative data can be compared by differences or ratios. Intervals (dates, lat/lon) add subtraction, and ratios (length, mass, temperature) also add division.
- **The same raw data can take different types.** Floating-point numbers plus a conceptual model of temperature can be nominal (burned or not), ordinal (cold/warm/hot), or quantitative (°F). The type is a modeling choice.
- **Worked example: U.S. Census data.** People Count, Year, and Age are quantitative. Sex and Marital Status are nominal.

### Marks, Visual Attributes, and Encodings [slides 25-29]
- **Bertin's vocabulary (1967).** Marks are points, lines, and areas. Visual attributes that control appearance are position (x, y), size, value, texture, color, orientation, and shape.
- **Encodings map data to attributes.** In the county example, one bar chart sets nominal(county) → x and quant(population) → length. A scatterplot sets quant(acreage) → x and quant(population) → y, and adds nominal(county) → color and quant(avg_income) → size. Other examples are a bar mark with nominal(country) → color and an area mark with quant(year) → x and quant(population) → y.
- The "best" encoding is the one that is perceptually most effective for the data type. The grammar-based formulation is Vega-Lite (Satyanarayan et al. 2016).

### Graphical Perception [slides 30-45]
- **Position** is judged precisely: A, B, and C are distinguishable, collinear, and in a perceivable ratio (BC is twice AB). It encodes quantitative data well.
- **Color.** Value (gray level) is perceived as ordered, so it suits ordinal data. Fine differences are hard to see, so it is weaker for quantitative data. Hue is typically perceived as unordered, so it suits nominal data. On the choropleth example, we can see which areas have higher rates, but it takes effort to tell whether they are 2x or 3x higher.
- **Bertin's levels of organization.** Position and size work for nominal, ordinal, and quantitative data. Value is good for nominal and ordinal and only marginal for quantitative. Texture is good for nominal and marginal for ordinal. Color, orientation, and shape are suited only to nominal data.
- **Just-noticeable-difference demos.** Quick visual judgments were requested for brightness (RGB 128 vs. 130), area (10000π vs. 13924π px), and length (1000 vs. 1392 px). Length, re-encoded from the same quantities, makes the comparison far easier than area.

### Cleveland and McGill (1984) [slides 46-48]
- Experimental tests relate encodings to the accuracy of the differences we perceive. In the slide's task, viewers judge the distance between pairs of curves; the true differences appear as a separate plot of the gaps.
- Systematic result for comparing relative magnitude, from most to least accurate: position on a common scale, position on a non-aligned scale, size/length, slope, angle, area, volume, then color hue-saturation-density. The slides mark this as the reason pie charts (angle and area) get criticized.
- **Touch (Khalaila et al. 2025).** Eleven blind and low-vision readers used swell-paper charts. The ranking matched: length on a common axis, then length, angle, and area. Readers described strategies such as finger "calipers" for length, a "bevel gauge" for angle, a "paint can" for area, and a "stud finder" for pop-out. One participant said charts built "from a visual place… mean nothing."

### Conveying Uncertainty [slides 49-54]
- **Kay et al. (2016), "When (ish) is my bus?"** People simplify distributions and attend to point estimates, such as "10 min until the bus comes." The slides show per-route arrival distributions with a point estimate on the right.
- **Suggested fix: quantile dot plots.** Naive random draws from a distribution give a noisy dotplot that differs between instances. Evenly spaced quantiles from the inverse CDF give a stable, consistent discrete representation. Counting dots gives interval estimates: with 50 dots, a rider willing to miss the bus 3/50 times counts 3 dots from the left for a one-sided 94% prediction interval.
- **FiftyPlusOne (2026).** The 2026 House forecast draws one square per simulated election, so the outcome distribution is directly countable.
- **Hofman, Goldstein, and Hullman (2020).** Standard error (uncertainty in the population mean) and standard deviation (uncertainty in a single sample) are two common displays. In the experiment, people overestimate treatment effects when shown standard errors rather than standard deviations.
- **Zhang et al. (2023).** "Even experts draw the wrong conclusions." Showing only inferential uncertainty "can lead to significant overestimates of treatment effects, even among highly trained experts." The slide's figure contrasts SE-only plots with SE plus raw points at N=100 vs. N=800. More data shrink inferential uncertainty but do not systematically reduce outcome variability.

### Charts and Captions [slides 55-59]
- **Kim, Setlur, and Agrawala (2021)** study line charts with captions, using a 30-year fixed mortgage rate chart. The peak (18.5% in 1981) is the visually salient feature, while a small 1997-1999 rise is the less salient one.
- **Caption about the minor rise** ("increased slightly from 1997 to 1999"): chart emphasis ≠ caption emphasis, and the takeaway follows the chart. 37% reported the peak as a main takeaway; 11% reported the captioned rise.
- **Caption about the peak** ("reached its peak of 18.5% in 1981"): chart emphasis = caption emphasis, and 57% reported the peak.
- **Wang, Sun, and Szafir (2026), multimodal data comprehension.** Order matters. Chart-first reading is exploratory, and text-first reading is confirmatory, "akin to framing effects." The slide's example is a 2023 snowfall map with a "tale of two winters" text blurb, and readers' revised comprehension differs by order.

### Intentionally Difficult Visualizations [slide 60]
- The default position in visualization and in HCI more broadly is to optimize for clear, correct interpretation.
- Hullman and Adar (2011) argue that difficult visualizations may support better comprehension and recall. The example pairs a chartjunk-heavy "Cash Crunch" tractor graphic with a plain line chart of the same data.
- **Mechanism.** Difficulty induces active processing. It forces active construction of meaning, and disfluent learning experiences avoid heuristics and superficial reasoning. A related reference in the deck is Li and Moacdieh (2014) on whether chartjunk is useful.

### Rhetoric, Semiotics, and "Truth" [slides 61-63]
- **Hullman and Diakopoulos (2011).** Visualizations embed rhetorical goals to tell a story. Semiotics holds that signs derive meaning from culture and from nearby signs. Rhetoric enters through omission, how uncertainty is represented, visual metaphor (up and right = good), and other choices. The example is a House of Representatives graphic of the Democrats' health plan, set against a redesign by a graphic designer (Robert Palmer) that replies to it.
- **viz2viz (Wu, Chung, and Adar 2023).** Uses ControlNet-style control techniques to generate visualizations that reflect a desired narrative or semiotics. The examples are a pie chart rendered as a city-and-landscape disc, a bar chart as stacked cups and bottles, a network as flowers, and an area chart as a roller coaster.
- **Is vis "truth"? (Lee et al. 2021, the assigned reading).** Narrative visualization can be tuned to any goal. A group of scientific skeptics used the rhetorics of science and visualization to "follow the data" on COVID vaccines to its own conclusions. Visualization is not an objective process that always produces correct answers.

### Wrap-up [slides 64-67]
- **Summary.** Visualizations are encodings from data to marks and visual attributes, based on data types. Cognitive and perceptual systems determine which encodings are effective, and we (mis)read data if it is encoded poorly. The active research frontier covers how readers perceive uncertainty, how charts and captions combine, and how visualizations persuade.
- **Next step.** CS 448B (Visualization), which covers data models, graphical perception, visual encoding and interaction, exploratory and network analysis, and hands-on work with Vega-Lite and D3.js.

## Concepts Introduced
- [[Data Visualization]] — computer-generated, interactive visual representations of data that amplify cognition
- [[Visual Encoding]] — a map from data fields to visual attributes of marks
- [[Graphical Marks]] — geometric primitives (points, lines, areas) that carry visual attributes
- [[Visual Variables]] — Bertin's controllable attributes of a mark: position, size, value, texture, color, orientation, shape
- [[Levels of Measurement]] — Stevens' nominal, ordinal, and quantitative (interval/ratio) scales
- [[Graphical Perception]] — the study of how accurately people decode quantities from visual encodings
- [[Cleveland-McGill Perceptual Ranking]] — ordering of encodings by judgment accuracy, from common-scale position to color density
- [[Anscombe's Quartet]] — four datasets with identical summary statistics but different structure
- [[Vega-Lite]] — a grammar of interactive graphics for declaring visualizations as encodings
- [[Uncertainty Visualization]] — displaying distributions and intervals, and the misreadings this causes
- [[Quantile Dot Plot]] — a stable discrete display of a distribution built from evenly spaced quantiles
- [[Inferential Uncertainty vs. Outcome Variability]] — uncertainty in a mean (SE) vs. spread of individual outcomes (SD)
- [[Chart-Caption Integration]] — how the emphasis of a chart and its caption jointly determine readers' takeaways
- [[Desirable Difficulty in Visualization]] — difficult or embellished charts that induce active processing and recall
- [[Visualization Rhetoric]] — persuasive and framing choices embedded in visual representations

## Connections to Other Lectures
- **Lecture 04 Design Cognition and Lecture 14 Cognitive Models:** Visualization is an applied case of perceptual and cognitive theory. Perceptual accuracy rankings and the active-processing argument are cognition results used as design guidance. Norman's "Things That Make Us Smart" reading frames representations as cognitive artifacts.
- **Lecture 12 Content Creation:** The same recipe (extract principles from expert output, make them algorithmic, test them in studies) underlies automated chart design, and viz2viz is a generative-content example.
- **Lecture 15 Methodology:** The controlled perception studies here (Cleveland-McGill, Hofman et al., Kim et al.) are examples of how HCI measures comprehension.
- **Lecture 10 Human-Centered AI and Lecture 09 Societal Computing:** Uncertainty communication and the framing and persuasion findings bear on how AI outputs and social-media data graphics mislead.
- **Lecture 16 Accessibility (not yet held):** The tactile-graphics study is a preview of accessibility questions.
- **Other courses in the repo:** The `cme295` LLM lectures discuss model-evaluation charts, and `cs224r` and `cs329z` involve reading learning curves and distributional results. Vega-Lite-style declarative specifications are also what LLM chart-generation systems typically emit.

## Open Questions
- Do the Cleveland-McGill rankings hold for modern interactive and animated encodings, and for readers with different perceptual abilities?
- If difficulty aids recall but harms accurate reading, when is "intentional difficulty" justified, and who decides?
- Which uncertainty displays (quantile dot plots, raw points, intervals) best communicate risk to non-experts, and how would one measure "best"?
- If a chart's emphasis dominates its caption, who is responsible for an unintended takeaway: the chart author, the caption writer, or the reader?
- Generative tools can tune visualizations to any narrative. What safeguards, if any, should accompany them, given that skeptics already use orthodox practices to promote unorthodox claims?
- What would encodings designed natively for touch, rather than adapted from visual charts, look like?
