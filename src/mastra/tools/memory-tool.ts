import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

export const memoryTool = createTool({
  id: 'learning-memory',
  description: 'Save or recall a fictional learner note. A note is not evidence.',
  inputSchema: z.object({
    action: z.enum(['remember', 'recall']),
    note: z.string().max(500).optional(),
  }),
  execute: async () => {
    // TODO: store and retrieve the learning note in SurrealDB.
    throw new Error('The memory tool is not built yet. See docs/07-knowledge-and-memory.md.');
  },
});
