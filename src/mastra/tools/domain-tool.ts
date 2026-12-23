import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

export const domainTool = createTool({
  id: 'read-domain-model',
  description: 'Read the learner-maintained vocabulary and ontology notes.',
  inputSchema: z.object({}),
  execute: async () => {
    // TODO: read the learning vocabulary and ontology files and return them.
    throw new Error('The domain tool is not built yet. See docs/07-knowledge-and-memory.md.');
  },
});
