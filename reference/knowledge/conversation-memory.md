# Reference: Mastra conversation history in SurrealDB

This is an **additional exercise** using Mastra's `Memory` and SurrealDB's official `SurrealDBStore`, rather than the earlier explicit single-note tool. Install the packages as described in the [learning guide](../../docs/07-knowledge-and-memory.md). It requires a compatible SurrealDB instance and database user able to create the adapter's tables. This integration is based on vendor documentation and has not been tested in this repository against every local or cloud configuration.

In `src/mastra/index.ts`, preserve your existing imports and agent registration, and add storage using your existing connection helper:

```ts
import { Mastra } from '@mastra/core/mastra';
import { SurrealDBStore } from '@surrealdb/mastra-ai';
import { connectDatabase } from '../data/database';
import { matterAgent } from './agents/matter-agent';

const db = await connectDatabase();
const store = new SurrealDBStore({ id: 'lawv-memory', db });
await store.init();

export const mastra = new Mastra({
  agents: { matterAgent },
  storage: store,
});
```

In `src/mastra/agents/matter-agent.ts`, keep the tools and instructions you built. Add this import:

```ts
import { Memory } from '@mastra/memory';
```

Add the following property within the existing `new Agent({ ... })` configuration:

```ts
memory: new Memory({ options: { lastMessages: 20 } }),
```

This enables message-history memory, which is scoped to a resource and conversation thread, not automatic evidence extraction or semantic recall. The model must still use source tools for matter claims. Keep fictional data, do not expose this unauthenticated demo publicly, and do not treat resource or thread IDs as an access-control system. In the local `memory` database engine, messages disappear if the database server stops; a persistent database is needed to survive that restart. API calls may cost money. See the [Mastra memory documentation](https://mastra.ai/docs/memory/overview) and [SurrealDB integration](https://surrealdb.com/docs/integrate/integrations/ai-frameworks/mastra) for current requirements and details.
