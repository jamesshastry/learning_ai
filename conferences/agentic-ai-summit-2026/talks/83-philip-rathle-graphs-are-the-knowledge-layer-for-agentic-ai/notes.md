---
type: Talk Notes
title: "Graphs Are the Knowledge Layer for Agentic AI"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "83"
speaker: Philip Rathle
speaker_org: Neo4j
track: atlas
session_type: talk
video: https://youtube.com/watch?v=aSJL9EuT2aE
tags: [knowledge-graphs, graph-rag, enterprise-ai, agent-memory, semantic-layer, ontology, multihop-reasoning, neo4j]
timestamp: 2026-08-13T00:00:00Z
---

# Graphs Are the Knowledge Layer for Agentic AI

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Philip Rathle (Neo4j)
**Video:** [YouTube](https://youtube.com/watch?v=aSJL9EuT2aE)

## TL;DR
Rathle argues that the scattered enterprise AI vocabulary — knowledge, context, semantics, memory, ontology — converges on a single architectural pattern he calls the enterprise knowledge layer: a graph-backed store that sits between apps/agents/tools and the organization's operational and analytic data sources. Drawing on patterns observed across thousands of Neo4j customers, he shows three deployed shapes of this layer (Walmart's people/career graph for ~1.6M employees, Uber's rules graph spanning 15,000 cities, and a major gaming company's graph-as-semantic-layer for a multi-agent system), and argues that the reason each team chose graphs is that their data natively shows up as networks, hierarchies, and paths — the exact shape the ISO-blessed property graph model was standardized for two years ago. He contrasts the knowledge layer against the alternatives agents otherwise have (foundation models trained on the world's data not yours, expensive and immediately stale fine-tuned models, rows and columns that only answer fixed questions, opaque vectors, siloed org data), and lists what agents actually require: real-time low-latency read/write, mixed structured/unstructured storage, cross-silo connection, a (graph) RAG corpus, and data access controls. The closing argument is that the knowledge layer is not passive storage but a compute surface — graph querying, graph algorithms, GNNs, visualization — delivering graph RAG accuracy gains, multihop reasoning, semantic maps, decision traces, and long-term/procedural memory.

## Key Takeaways
- The "enterprise knowledge layer" is one pattern unifying knowledge, context, semantics, memory, and ontology; it is explicitly *not* a lift-and-shift of all enterprise data, but pulling signal out of noise and connecting it, built up incrementally.
- Walmart's people AI knowledge graph serves roughly 1.6 million employees, encoding people, current and historical reporting structure, accumulated skills, past projects, open jobs, and job requirements — career recommendations fall out of "connecting the dots," described as solving HR by degrees of Kevin Bacon.
- Because a model sits between the human and the graph, you get optionality: answer by feeding the model more context (nondeterministic) or read the answer directly from the graph (deterministic).
- Uber's is a rules graph: 15,000 cities with differing offerings, names, laws, regulations, and Uber's own variation reasons — the rules are both stored *and executed* in the graph.
- A major gaming company uses the graph as a semantic layer: conversational AI → API layer → multi-agent system → graph that maps business terms and their relationships down to physical and data infrastructure, giving agents a map of where in the enterprise to find data.
- Two years ago the ISO blessed the property graph data model — the first new database data model in nearly 40 years — aimed at data that appears as networks, hierarchies, and paths.
- Data lakes and lakehouses do centralize across silos but at the cost of losing the connections between the data; the knowledge layer centralizes *and* connects. Neurosymbolic framing: models and vector DBs are unintelligible under introspection, whereas a graph is human-readable and machine-executable.
- Cited research from the UK's centre for data and AI innovation: agents using graph RAG versus vector-only are ~80% more truthful, answer roughly twice as many questions, hallucinate less, and use far fewer tokens.
- Customers repeatedly report models answer complex natural-language questions better via graph queries than relational ones, because a question expressible in five lines of GQL/Cypher can take 200 lines of SQL — a terser representation nearer to human language.
- The knowledge layer is a compute surface, not passive storage: graph querying, graph algorithms (clustering, link prediction), similarity/search, GNNs, and visualization.

## Detailed Notes

### 00:02 — Collapsing the buzzwords into one pattern
Rathle opens by naming the terms saturating AI discourse — knowledge, context, semantics, memory, ontology — and says that rather than treat them as separate topics he will unify them under the knowledge layer. The framing is empirical rather than theoretical: it comes out of working with thousands of customers over the last few years and noticing that they repeatedly assemble these ingredients the same way.

### 00:33 — What the knowledge layer is and does
The architecture diagram shows apps, agents, and tools accessing a knowledge layer that in turn draws from operational data sources on one side and analytic data sources on the other. He is careful to disclaim scope: this is not a lift and shift, and knowledge as distinct from data does not mean everything about everything — it means extracting signal from noise and connecting it, with the connections being the essential part. Adoption is incremental: start small, build up. Functionally the layer stores structure, context, and meaning; provides a uniform memory and retrieval layer for agents; bridges human and machine understanding; and links and unifies data sources and objects, storing them as a graph. The human/machine bridge is where he invokes neurosymbolic AI — decades old but returning via graphs — noting that introspecting a model or a vector database yields something unintelligible to a person, while a graph can be understood by a human and executed by a machine.

### 02:15 — Three deployed examples: Walmart, Uber, a gaming company
The Walmart people AI knowledge graph is an agentic application usable by the company's ~1.6 million employees to navigate their career journey. The graph holds people, the reporting structure and its history, skills and how they accumulated over time, projects worked on, open jobs, and job requirements; recommendations emerge from connecting the dots ("solving for HR by degrees of Kevin Bacon"). A model sits between human and graph, so answers can come from the model given more context or deterministically from the graph. Uber's is a rules graph covering 15,000 cities with different offerings under different names, different laws and regulations, and Uber's own reasons for varying offerings — stored and executed in the graph. The third, at one of the world's largest gaming companies, chains conversational AI to an API layer to a multi-agent system, with the graph as semantic layer mapping business terms and concepts and their relationships to physical and data infrastructure, so agents get a map of where to find data in the enterprise. Rathle classifies these as three kinds of graph: semantics/ontology (domain graph), rules (a form of procedural memory), and the semantic map.

### 04:36 — Why these teams chose graphs: networks, hierarchies, paths
The core insight shared across the three is that their data already showed up as a network — computer networks, social networks, communications, biology, ecology, transportation — or as a hierarchy, as in Walmart's HR case, which is really multiple hierarchies, or as journeys (career, customer, patient). You can choose to represent these in tables, which has been the dominant approach for decades, but there is a newer option: as of two years ago the International Standards Organization blessed the property graph data model, the first new data model in the database space in nearly 40 years, purpose-built for data that appears as networks, hierarchies, and paths.

### 05:55 — Why the existing options fall short
He walks the alternatives. A foundation model is trained on the world's data, not yours. Training your own small model is expensive, and the minute it is trained it is already out of date; worse, everything trained into it becomes fair game for any agent answering any decision for any purpose, which collides with enterprise access controls. It can still hallucinate, lacks discernment, and is a black box. Static rows and columns are where most data lives and are great for fixed, simple questions — but intricate, complex, unpredictable question sequences are precisely where graphs have always shone, which he calls the main reason people have used graph technology over his decade-plus in the field. Other unstructured data is hard to mine and make sense of; vectors are completely opaque and arguably a one- or two-trick pony; and organizational data is spread across silos, raising the question of how agents can share the intelligence of the entire company rather than one system. He then cites Gartner's recommendation that data and analytics leaders redesign their architecture to make the context layer the central brain for AI agents delivering trusted intelligence.

### 07:48 — What agents require of knowledge
Five requirements. First, agents are highly interactive, so they cannot sit on a data lake or lakehouse — they need a real-time system with low-latency retrieval plus the ability to write back, enabling a virtuous cycle of self-improvement. Second, storage for structured, unstructured, and semi-structured data. Third, bringing data together across silos — where lakes and lakehouses centralize but lose the connections. Fourth, a RAG corpus, and specifically a graph RAG corpus. Fifth, data access controls, for corporate firewall, security, and privacy reasons.

### 08:54 — Anatomy of the layer: domain data, ontology, memory
Zooming in, the layer has three strata. At the top, domain data connected as a graph — your own domain plus third-party reference data — with the option of running graph queries virtually against data lakes (virtual graph). The ontology bucket includes the semantic layer: business meaning and how it maps to where the data is physically located, effectively a business-and-technology map. Last is memory. Conversational memory is the raw texts and prompts; by analogy to the human brain's sleep-driven memory consolidation, long-term memory captures what matters and how it connects, and both long-term and procedural memory are best stored as a graph, as are context and decision traces.

### 10:16 — The payoff, and the graph-RAG evidence
Compressing a whole presentation into one slide, he lists the roles of the knowledge layer: providing context for better agent answers; connecting silos; giving knowledge transparency and the option of deterministic processing; respecting data access controls; and — surprising to him — handling complex questions much better. On evidence, he points to a just-published paper from the UK's centre for data and AI innovation reporting roughly twice as many questions answered, 80% better fidelity, lower hallucinations, and fewer tokens. On complex questions, customer after customer reports models answer complex natural-language questions better through graph queries than relational ones, because GQL or Cypher can express in five lines what takes 200 lines of SQL — a terser representation nearer to human language.

### 11:50 — Enterprise graph types, top-down and bottom-up
Two ways to approach what data to model. Breadth-first / top-down treats the enterprise itself as a connected organism and builds a map connecting the silos. Bottom-up starts from a specific graph — for example the product graph, a product hierarchy supporting recommendations, product pricing, and inventory — and grows: connect the product graph to supplier data and you get supply chain optimization; the employee graph gives career journeys. These build out incrementally. He flashes a slide mapping top AI use cases (drawn from data from top systems integrators and top AI labs) to the kinds of graphs that show up and the AI motions they enable, including multihop reasoning and agentic workflows.

### 13:06 — The knowledge layer computes, it does not just store
His stated one takeaway: the knowledge layer is not a passive place where you store information — it performs computation. Forms include graph querying (pattern matching and filtering), graph algorithms (clustering, link prediction), similarity and search, GNNs (which he describes as producing a topological vector, another kind of vector), and graph visualization. The resulting advantages: graph RAG accuracy improvements, multihop reasoning for more complex agent tasks, semantic maps of the enterprise, decision traces ("a whole talk in itself"), and memory.

### 14:03 — Resources and close
He closes with pointers: his own "introducing graph RAG" piece from two years ago that he says still holds up; a newly published piece from two weeks prior describing the enterprise knowledge layer in prose; the paper reporting that agents using graph RAG versus vector-only are 80% more truthful, answer twice as many questions, hallucinate less, and cost less in tokens; and a QR-code landing page with further learning, including deeplearning.ai courses (noting Andrew Ng was at the summit that day) and Neo4j's GraphAcademy. He signs off encouraging the audience to go find their own graph.

## Notable Quotes
- "Knowledge distinct from data doesn't mean everything about everything. It means let's pull up the signal from the noise and let's connect it up."
- "It's almost like solving for HR by degrees of Kevin Bacon."
- "Your data lakes and lakehouses bring data together from across the silos but at the expense of losing the connections between them. You're centralizing everything but you're not connecting it."
- "The knowledge layer isn't just a passive place where you store information."

## Concepts Introduced
- [[Enterprise Knowledge Layer]] — A graph-backed layer between agents/apps/tools and enterprise operational and analytic sources that stores structure, context, and meaning and serves as uniform memory and retrieval.
- [[Property Graph Data Model]] — The ISO-standardized (as of two years ago) data model for representing data that appears as networks, hierarchies, and paths.
- [[Graph RAG]] — Retrieval-augmented generation over a graph corpus rather than vectors alone, reported to yield more truthful answers, more questions answered, and fewer tokens.
- [[Rules Graph]] — A graph in which business/regulatory rules are both stored and executed, a form of procedural memory (Uber across 15,000 cities).
- [[Semantic Layer]] — Business terms, concepts, and their relationships mapped down to physical and data infrastructure, giving agents a map of where enterprise data lives.
- [[Neurosymbolic AI]] — Decades-old pairing of neural and symbolic representation, revived via graphs because a graph is human-introspectable and machine-executable where models and vectors are opaque.
- [[Long-Term and Procedural Memory]] — Consolidated agent memory (what matters and how it connects, plus how-to knowledge, context, and decision traces), best stored as a graph.
- [[Multihop Reasoning]] — Chaining across multiple graph relationships to answer complex questions, enabling agents to perform more complex tasks.
