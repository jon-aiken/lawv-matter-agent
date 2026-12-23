# Build the agent's knowledge and memory

You have built an agent that reads a fictional matter. Now build a small domain model around it and give the agent an explicit note it can remember. This exercise is challenging: work through one stage at a time. You can ask Codex to explain a file or an error, but don't paste secrets or real client material into it.

**Before starting:** Complete the [core build](02-build-and-challenge.md), including registering `matterTool`. Your SurrealDB database must be running or available in Cloud, the fictional matter seeded, and Mastra Studio running in your browser. The graph and memory in this chapter are new exercises; a complete [reference](../reference/knowledge/README.md) is available separately. Use fictional data only.

## 1. Vocabulary: decide what words mean

Open `learning/vocabulary.csv` in your editor or a spreadsheet app. Each row is a concept with an identifier, preferred label, definition, alternative label, broader concept and scope note.

1. Read the fictional matter and add at least two terms, such as **milestone** and **conditional target**.
2. Write a short definition in your own words. Give each concept an identifier that does not contain spaces.
3. Decide whether a term could mean different things in different contexts. Record that distinction in `scope_note`.

**Checkpoint:** Another learner can read your vocabulary and explain what the term means in this matter. This is a small controlled vocabulary, not a complete legal dictionary.

## 2. Thesaurus: connect language to concepts

Add alternate labels in the `alternate_labels` column, separated by `|`. For example, decide whether a participant might say “deadline” when they mean “delivery date”. An alternative label helps you find the same concept; it does not mean every use of those words has exactly the same legal meaning. Record qualifications in the scope note.

Add one related concept and explain how it differs. For example, a *delivery target* and a *binding deadline* are related but should not automatically be treated as equivalent. This simple table is a learning thesaurus, not a full SKOS implementation.

## 3. Taxonomy: organise broader and narrower concepts

Use `broader_concept` to link a narrower concept's ID to a genuinely broader concept. Is a **delivery date** a kind of **claim**, as the starter currently suggests? Or is a claim something a person can make *about* a date? Correct that entry if appropriate. Add at least one defensible broader/narrower pair of your own.

**Checkpoint:** Read each relationship as “a narrower concept is a kind of its broader concept.” If that sentence is false, use another relationship instead. A taxonomy describes types; it is not a timeline or a list of evidence.

## 4. Ontology: define the things and relationships

Open `learning/ontology.md`. Extend the class and relationship tables. Start with `Person`, `Assertion` and `Document`; add a class for an organisation or issue and define one relationship involving it. For every relationship specify its direction, meaning, and permissible source and target classes.

Work through: `Person → makes → Assertion → recorded_in → Document`. Why does `recorded_in` not mean that the document proves the assertion? How would you relate two assertions about the same issue without collapsing them into one fact?

**Checkpoint:** Your ontology explains what kinds of thing exist and how they can be connected. The vocabulary names concepts, the taxonomy organises types, and the ontology adds explicit relationships and meaning.

## 5. Give the agent access to your domain model

The vocabulary and ontology files are learning artefacts until the agent can read them. Open `src/mastra/tools/domain-tool.ts` and replace its placeholder with a tool that reads `learning/vocabulary.csv` and `learning/ontology.md` from the project folder, returning them as labelled strings. Node’s `readFile` from `node:fs/promises` and `resolve(process.cwd(), ...)` can locate them. Treat these as definitions, not evidence about the dispute. The [reference domain tool](../reference/knowledge/domain-tool.ts) shows one implementation.

Import `domainTool` into `src/mastra/agents/matter-agent.ts`, register it alongside `matterTool`, and add an instruction to consult it for questions about concepts and relationships. Run `npm run check` and restart Studio. Ask: “What is the difference between an assertion and a source in our domain model?” Inspect the tool call and compare its answer to your files. The CSV includes the preferred terms, alternative labels and taxonomy; the ontology file includes your class and relationship definitions. Changes to the files are read on the next tool call.

## 6. Metadata: give sources context

For each source, decide what you need to know **about** it: a stable reference, title, creation date and source type are a start. Add two more fields to your ontology notes. Consider who created a source, where it came from, what it records and when it was obtained. Do not assume the date a note was created is the date an event occurred.

**Checkpoint:** You can explain why source metadata supports inspection and provenance but does not itself prove an assertion.

## 7. Build the knowledge graph in SurrealDB

Open `learning/knowledge-graph.surql`. It contains two person records. Extend it to create two separate assertion records (`assertion:a1`, `assertion:a2`) and two document records (`document:d5`, `document:d6`). Use the words and source details from [the fictional matter](03-the-matter.md). Include `ref`, `text`, `status` and `topic` for each assertion; add `ref`, `title`, `created_date`, `source_type` and `text` for each document.

SurrealQL example for **one** assertion:

```surql
UPSERT assertion:a1 SET ref = 'A1', text = '1 June was a firm delivery date.', status = 'disputed', topic = 'delivery date';
```

Connect the records with directed graph edges. For example:

```surql
RELATE OR UPDATE person:maya->makes:maya_a1->assertion:a1;
RELATE OR UPDATE assertion:a1->recorded_in:a1_d5->document:d5;
```

Add the equivalent edges for Alex, A2 and D6. Fixed edge IDs and `OR UPDATE` make this example repeatable on supported SurrealDB versions (3.1.5 or newer). Save the file. From a project terminal run:

```bash
npm run seed:graph
```

This executes **your** learning file against the database selected by `.env`. It writes or updates the example graph records. In SurrealDB Studio, select the same namespace and database, then explore the records and graph; or run:

```surql
SELECT * FROM person;
SELECT * FROM assertion;
SELECT * FROM document;
SELECT * FROM makes;
SELECT * FROM recorded_in;
```

**Checkpoint:** There are two distinguishable assertions, two people, two source documents, and four directed edges. Check each `in` and `out` value. If you want to compare or need help, see the [graph reference](../reference/knowledge/knowledge-graph.surql). This graph represents a small subset of the matter; the original matter record is still present.

## 8. Make the graph available to the agent

Open `src/mastra/tools/graph-tool.ts`. The starter deliberately throws an error. Replace the placeholder with an implementation that:

1. Imports `connectDatabase` from `../../data/database`.
2. Connects to SurrealDB, reads the `person`, `assertion`, `document`, `makes` and `recorded_in` records, and returns them in a labelled object.
3. Closes the database connection in a `finally` block. Do not accept arbitrary SurrealQL from the model.

A fixed query can use `db.query('SELECT * FROM person; SELECT * FROM assertion; SELECT * FROM document; SELECT * FROM makes; SELECT * FROM recorded_in;')`. The SDK returns one result per statement; use array destructuring to label them. See the [reference graph tool](../reference/knowledge/graph-tool.ts) if you get stuck.

In `src/mastra/agents/matter-agent.ts`, import `graphTool` and add it to the existing `tools` object alongside `matterTool` and `domainTool`. Add an instruction explaining when to use the graph and that its edges attribute claims rather than verify them. Run `npm run check`, restart Studio if needed, and ask: “Using the graph, who makes A1 and where is it recorded?” Inspect the tool call and compare it to the graph.

## 9. Give the agent a small memory

This exercise uses **explicit application memory stored in SurrealDB**: the agent gets a tool to save and retrieve one fictional learner note. It is not automatic chat history, semantic recall or the hosted SurrealDB Agent Memory product.

Open `src/mastra/tools/memory-tool.ts`. Its input has an action (`remember` or `recall`) and an optional note. Replace the placeholder so that it:

1. Imports and calls `connectDatabase`.
2. For `remember`, rejects an empty note and saves the text to `learning_memory:focus`, with `kind = 'learner_note'`. Use a bound `$note` parameter, not string concatenation. Saving again overwrites this one note.
3. For `recall`, reads that record and labels it as a learner note.
4. Closes the connection in `finally`.

Examples of the two database operations:

```ts
await db.query('UPSERT learning_memory:focus SET note = $note, kind = "learner_note" RETURN AFTER;', { note });
await db.query('SELECT * FROM learning_memory:focus;');
```

Inspect the [reference memory tool](../reference/knowledge/memory-tool.ts) for one full implementation. Import `memoryTool` into the agent and register it alongside the other tools. In your instructions require an **explicit request** before storing a note, and state that a learner note is not evidence or a verified fact. Run `npm run check` and restart Studio.

**Try it:** In Studio say, “Remember my fictional learning focus: compare both accounts before deciding.” Check that the memory tool was called. Start a new chat and ask, “What fictional learning focus did I ask you to remember?” Check the tool call and answer. In SurrealDB Studio query:

```surql
SELECT * FROM learning_memory:focus;
```

The graph and the memory are separate: a user note does not change an assertion or establish it as true. Delete the sample note with `DELETE learning_memory:focus;` if you wish to reset it. This example has **one shared record**, not per-user or per-matter isolation; never use it for real client data. With the local `memory` database engine it lasts only until SurrealDB stops. A persistent cloud database retains it according to that service's lifecycle. It is not the same as the agent remembering every previous message.

## 10. Add conversation history using SurrealDB

The explicit note you just built teaches how memory can be written and read. To give the agent **conversation history** across turns, connect Mastra's memory system to SurrealDB's official storage adapter. This is a separate mechanism: it saves conversation messages and uses a resource and thread identity; it does not automatically make what a user said true or turn it into evidence.

1. Keep your database running. In a new project terminal, install the two integrations:

   ```bash
   npm install @mastra/memory @surrealdb/mastra-ai
   ```

   This updates your own `package.json` and lockfile. The adapter requires compatible versions of Node.js, Mastra and SurrealDB; check the [integration requirements](https://surrealdb.com/docs/integrate/integrations/ai-frameworks/mastra). Your database user must be allowed to create the adapter's tables. This optional integration has not yet been verified against every local or cloud configuration in this project.
2. Follow the [conversation-memory reference](../reference/knowledge/conversation-memory.md) to add `SurrealDBStore` to `src/mastra/index.ts` and a `Memory` instance to your existing agent. Preserve the other tools you built. Run `npm run check` and restart `npm run dev`.
3. In Mastra Studio, start a new conversation. Say, “For this fictional exercise, call me Sam.” Follow up in the **same thread** with “What name did I ask you to use?” Inspect the memory information in Studio.
4. With the database still running, restart the Mastra dev server and reopen the **same conversation thread**. Ask again. Compare this with a new thread. The resource and thread identify which history to retrieve; do not assume different threads automatically share messages or provide security isolation.
5. Inspect the new memory-related tables in SurrealDB Studio. If you stop a database started with the `memory` engine, all its contents disappear; use the Cloud path or another persistent setup to retain them after the database itself stops.

**Checkpoint:** Explain the difference between a remembered conversation, your explicit learner note, and a source-backed claim in the matter graph. Do not use real information: this is a single-user learning system, not an authenticated legal application.

## 11. Examine your design

- What happens if a remembered note contradicts a source document? Which should the agent cite?
- What is the difference between a synonym, a narrower concept and an ontology relationship?
- Does an edge to a source establish that the source is reliable, or only record a relationship?
- How would you model two clients and restrict access? The single-user demonstration does not solve this.
- How would you evaluate retrieval, provenance and memory across multiple sessions?

For semantic recall and more advanced memory, investigate the [Mastra–SurrealDB storage integration](https://surrealdb.com/docs/integrate/integrations/ai-frameworks/mastra) and [SurrealDB Agent Memory](https://surrealdb.com/docs/agent-memory/integrations/frameworks/mastra). Those are distinct systems and require additional setup; they are not configured in this exercise.
