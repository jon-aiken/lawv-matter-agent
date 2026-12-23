# How the project works

1. `src/data/matter.ts` defines fictional documents and attributed assertions. Source references connect each assertion to the account that records it. They are fields within one matter record, not separate graph edges.
2. `npm run seed` writes that matter to the selected SurrealDB database. The local example uses a temporary in-memory database; the cloud path stores it in your cloud instance.
3. `src/data/database.ts` retrieves the record. During the exercise you finish `src/mastra/tools/matter-tool.ts` to expose that retrieval as a read-only agent tool.
4. During the exercise you complete `src/mastra/agents/matter-agent.ts`: register the tool and write the evidence instructions. Mastra Studio supplies a local browser interface for interacting with it.
5. `test/matter.test.ts` checks references and keeps two sample claims distinct. It does not test the model, database or legal correctness. The [reference solution](../reference/README.md) supplies example completed tool and agent files.

The agent decides whether to call its tool; instructions encourage retrieval but cannot guarantee it. Source references are data passed to a model, not automatic proof that its citations are accurate. Ask a human to check the source. No real data, production deployment, access control or legal advice is supported.

## Why one matter record?

A single record keeps setup and retrieval understandable. It also has limits: relationships are stored as labels and arrays rather than database graph edges, and there is no independent evidence provenance validation beyond the sample test. Modelling separate entities and relations is a worthwhile next exercise.

## Where memory fits

The core exercise stores matter data in SurrealDB; it does not configure persistent chat memory or use the optional SurrealDB Mastra storage adapter. The [knowledge and memory exercise](07-knowledge-and-memory.md) adds a separate explicit single-note memory tool backed by SurrealDB; it is not automatic conversation history. An agent remembering a conversation is different from recording an attributed claim and its source. If you add memory, test how it affects an agent's treatment of disputed statements.

## Further reading

- [Mastra agent documentation](https://mastra.ai/docs/agents/overview)
- [SurrealDB JavaScript SDK](https://surrealdb.com/docs/sdk/javascript)
- [SurrealDB's Mastra integration](https://surrealdb.com/docs/integrate/integrations/ai-frameworks/mastra)
