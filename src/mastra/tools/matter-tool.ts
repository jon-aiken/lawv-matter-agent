import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
// Build step 1: import getMatter from the database module.

export const matterTool = createTool({
  id: 'read-fictional-matter',
  description: 'Retrieve the fictional matter and its sources from SurrealDB.',
  inputSchema: z.object({}),
  execute: async () => {
    // Build step 2: replace this error with a call that returns the matter.
    throw new Error('The matter tool is not built yet. Follow docs/02-build-and-challenge.md.');
  },
});
