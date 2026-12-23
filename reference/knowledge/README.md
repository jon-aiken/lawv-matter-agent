# Knowledge and memory reference

These files are an example solution for [the knowledge and memory exercises](../../docs/07-knowledge-and-memory.md), not an independently runnable second application. Try the starter and guided exercises first. The core reference solution in `reference/solution/` is a prerequisite.

- `vocabulary.csv`: an example controlled vocabulary. Compare the taxonomy correction with your own.
- `knowledge-graph.surql`: a graph with two people, opposing assertions, their sources, source metadata and four named relationships.
- `domain-tool.ts`: reads the learner vocabulary and ontology for the agent.
- `graph-tool.ts`: reads graph records and edges.
- `memory-tool.ts`: stores and recalls one fictional learner note in SurrealDB.
- `conversation-memory.md`: a separate adapter configuration for Mastra conversation history in SurrealDB.
- `matter-agent.ts`: registers the core matter tool and all three new tools, and gives them instructions.

To use the complete example, first apply the [core solution](../README.md). Then copy the contents of these files into the corresponding destinations using your editor:

| Reference file | Destination |
|---|---|
| `vocabulary.csv` | `learning/vocabulary.csv` |
| `knowledge-graph.surql` | `learning/knowledge-graph.surql` |
| `domain-tool.ts` | `src/mastra/tools/domain-tool.ts` |
| `graph-tool.ts` | `src/mastra/tools/graph-tool.ts` |
| `memory-tool.ts` | `src/mastra/tools/memory-tool.ts` |
| `matter-agent.ts` | `src/mastra/agents/matter-agent.ts` |

Copying overwrites your work: commit or back it up first. From the project root run `npm run seed:graph`, `npm run check`, and `npm test`, then start or restart `npm run dev` and use the guide's manual checks. The example uses a **single shared note** and is suitable for one learner and fictional data only. It is explicit application memory stored in SurrealDB, not the hosted SurrealDB Agent Memory product and not Mastra's automatic conversation history. It is not a multi-user security boundary.
