import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

export const graphTool = createTool({
  id: 'read-matter-graph',
  description: 'Read attributed claims and their linked sources from the learning graph.',
  inputSchema: z.object({}),
  execute: async () => {
    // TODO: connect to SurrealDB, query the graph, and close the connection.
    throw new Error('The graph tool is not built yet. See docs/07-knowledge-and-memory.md.');
  },
});
